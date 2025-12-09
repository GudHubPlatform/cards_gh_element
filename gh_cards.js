angular.module('ghCardsModule', [])

.directive("ghCards", ['PipeService', 'GHConstructor', 'Message', 'GhDialog', '$location', function (PipeService, GHConstructor, Message, GhDialog, $location) {
    return {
        replace: false,
        scope: {
            ghFieldModel: '=',
            ghItemId: '@',
            ghAppId: '@',
            src: '@',
            limitTo: '@',
            fieldId: '@',
            ghViewId: '@'
        },
        restrict: 'E',
        controller: ['$scope', '$filter', async function($scope, $filter){
            $scope.appId = $scope.ghFieldModel.data_model.app_id;
            $scope.viewId =$scope.ghFieldModel.data_model.view_id;
            $scope.openViewId = $scope.ghFieldModel.data_model.cards_settings.view_id;
            $scope.isRecursion = $scope.ghViewId == $scope.ghFieldModel.data_model.view_id;
            gudhub.on('gh_items_update', { app_id: $scope.appId }, startCardsLoad, $scope);
            console.log($scope)
            $scope.styleCarts = {
                height: $scope.ghFieldModel.data_model.height_carts
            };

            $scope.styleCart = {
                width: $scope.ghFieldModel.data_model.width_cart
            };

            $scope.cards = [];

            let address = {
                app_id:  $scope.ghFieldModel.data_model.app_id
            };

            let fieldSortBy = $scope.ghFieldModel.data_model.cards_settings.sort_cards_field;
            let itemsOrder = $scope.ghFieldModel.data_model.cards_settings.items_order;

            let filtersList = {
                filters_list: $scope.ghFieldModel.data_model.filters_list
            };

            gudhub.on('filter', {
                app_id: $scope.ghFieldModel.data_model.app_id,
                field_id: $scope.ghFieldModel.field_id
            }, (event, data) => {
                filtersList.filters_list = [ ...($scope.ghFieldModel.data_model.filters_list || []), ...data]
                $scope.cards.applyFilter();
            });

            class Cards {
                constructor(items) {
                    this.items = items || [];
                    this.filtered = [];
                }

                filterByField() {
                    $scope.ghFieldModel.data_model.itself_filter.value = $scope.ghAppId + '.' + $scope.ghItemId;

                    return $filter('itself')(this.sortCardsByField(), $scope.ghFieldModel.data_model.itself_filter);
                }

                async applyFilter() {
                    this.filtered = await gudhub.util.getFilteredItems(this.filterByField(), filtersList.filters_list, $scope.ghFieldModel.data_model.app_id,$scope.ghAppId, $scope.ghItemId, $scope.ghFieldModel.data_model.field_groupe);
                    setTimeout(() => {
                        $scope.$digest();
                    },0)
                }

                sortCardsByField() {
                    return $filter('orderSort')(this.getItems(), {
                        id: fieldSortBy,
                        descending: Boolean(itemsOrder)
                    });
                }

                getItems() {
                    return this.items;
                }
            }

            async function startCardsLoad(){
                const items = await gudhub.getItems(address.app_id);
                $scope.cards = new Cards(items);
                $scope.cards.applyFilter();
            }

            await startCardsLoad();

            // Set info for selected item
            $scope.isSelected = function(item) {
              if (!item) return;
              return gudhub.util.isItemSelected($scope.appId, item.item_id);
            };
            // Set\delete selected item to selction itels array
            $scope.selectItem = async function(event, item) {
              if($scope.ghFieldModel.data_model.selected_item == '1'){
                event.preventDefault();
                event.stopPropagation();
                await gudhub.util.selectItems($scope.appId, [item]);
                $scope.$digest();
              }
            }

            $scope.$on('$destroy', () => {
                gudhub.destroy('gh_items_update', { app_id: $scope.appId }, startCardsLoad, $scope);
            });

        }],
        link: function (scope, elem) {
            let containerThatScroll = angular.element(elem[0].querySelector(".gh-cards"));
            
            containerThatScroll.bind('scroll', scrollWatcher);
            
            function scrollWatcher(){
            let heightToBottom = containerThatScroll[0].scrollHeight - containerThatScroll[0].scrollTop - containerThatScroll[0].clientHeight;

                if(heightToBottom < 500){
                    scope.limitTo = Number(scope.limitTo) + 20;
                    scope.$apply();
                }
            }

            // -----------------------------------------------------------------------------
            scope.openCard = function (item, event) {
                let element = event.target;
                let wasClick = false;
                let fieldModel = {};

                while (element != elem[0]) {
                    fieldModel = angular.element(element).scope().ghField;

                    if(fieldModel && fieldModel.settings && fieldModel.settings.editable){
                        wasClick = true;
                        return;
                    } else {
                        element = element.parentNode;
                    }
                }

                if(!wasClick && scope.ghFieldModel.data_model.cards_settings.action === 'open_item'){
                    let data = {
                        appId: scope.appId,
                        itemId: item.item_id,
                        view_id: scope.openViewId || scope.viewId
                    }
                    $location.path('act/open_item/' + data.appId + '/' + data.view_id + '/' + data.itemId);
                };
                
                if(!wasClick && scope.ghFieldModel.data_model.cards_settings.action === 'send_message'){
                  var message = new Message({
                    app_id: scope.ghFieldModel.data_model.send_message.app_id,
                    field_id: scope.ghFieldModel.data_model.send_message.field_id
                  }, scope);

                  message.emit('send_message', {
                    to:{
                      app_id: scope.ghFieldModel.data_model.send_message.app_id,
                      field_id: scope.ghFieldModel.data_model.send_message.field_id
                    },
                    value: item.item_id,
                  });
                };
								if (!wasClick &&  scope.ghFieldModel.data_model.cards_settings.action === 'view_dialog') {
									var viewDialogSettings = {
										appId: scope.appId,
										itemId: item.item_id,
										viewId: scope.openViewId || scope.viewId
									}
									
									GhDialog.show({
										position: 'full',
										toolbar: false,
										template: {
											toolbar: '',
											resizable: false,
											content: `
												<div class="add_container">
														<div class="cancel-container">
																<span gh-icon="cross 0893d2 25px normal" ng-click="cancel()"></span>
														</div>
														<div class="add_container_view_block">
																
																<gh-view app-id="{{settings.appId}}" item-id="{{settings.itemId}}" view-id="{{settings.viewId}}"></gh-view>
														</div>
												</div>`
										},
										locals: {
											settings : viewDialogSettings
										},
										controller: ['$scope', 'settings', function ($scope, settings) {
											$scope.settings = settings;
										}]
									}).then(function (data) {}, function () {});
								}
            }
        },
        template: `
            <div class="gh-cards" ng-style="styleCarts">
                <div class="card_block"  ng-if="!isRecursion"  ng-repeat="item in cards.filtered | limitTo : limitTo" ng-style="styleCart">
                <div ng-if="ghFieldModel.data_model.selected_item" class="row-count">
                    <span class="{{isSelected(item) ? \' selected\' : \'\'}}" gh-icon="checked 0893d2 16px normal" ng-click="selectItem($event, item)"></span>
                  <p>{{$index+1}}</p>
               </div>
                  <gh-view ng-click="openCard(item, $event)" class="gh-card"  app-id="{{appId}}" item-id="{{item.item_id}}" view-id="{{viewId}}" src-for-element="{{ghFieldModel.settings.typeInterpretation}}"></gh-view>
                  <br ng-if="ghFieldModel.settings.typeInterpretation == 'document'" />
                </div>
                <div ng-if="isRecursion">RECURSION! Please, check your settings!</div>
            </div>`
    }
}]);
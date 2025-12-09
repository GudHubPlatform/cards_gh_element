require('./gh_cards.js');
require('./cards.scss');
require('./reset_style.css');

export default class CardsData {
    constructor() {

    }

    getTemplate() {
        return {
            constructor: 'action',
            name: 'Cards',
            icon: 'cards',
            type: 'cards',
            model: {
                "field_id": 0,
                "field_name": "Cards",
                "field_value": "",
                "data_id": 0,
                "data_type": "cards",
                "file_name": "",
                data_model: {
                    app_id: 0,
                    view_id: 0,
                    width_cart: '512px',
                    height_carts: '512px',
                    field_groupe: '',
                    send_message: {
                      app_id: '',
                      field_id: ''
                    },
                    cards_settings: {
                        sort_cards_field: 0,
                        items_order :1,
                        action: '',
                        view_id: 0,
                    },
                    selected_item: 0,
                    itself_filter: {
                        active: false,
                        field_id: 0,
                    },
                    filters_list: [],
                    interpretation: [{
                        src: 'form',
                        id: 'default',
                        settings: {
                            editable: 1,
                            show_field_name: 1,
                            show_field: 1,
                            typeInterpretation: 'form'
                        }
                    },{
                        src: 'table',
                        id: 'icon',
                        settings: {
                            editable: 0,
                            show_field_name: 0,
                            show_field: 1,
                            typeInterpretation: 'table'
                        }
                    },{
                        src: 'document',
                        id: 'no_limit',
                        settings: {
                            editable: 0,
                            show_field_name: 0,
                            show_field: 1,
                            typeInterpretation: 'document'
                        }
                    }
                ]
                }
            }
        };
    }

    /*------------------------------- ACTION INTERPRETATION --------------------------------------*/
    getInterpretation(gudhub, value){
        return [{
            id: 'default',
            name: 'Default',
            content: ()=>
             '<gh-cards gh-field-model="field_model" gh-app-id="{{appId}}" limit-to="20" field-id="{{fieldId}}" gh-item-id="{{itemId}}" gh-view-id="{{$parent.viewId}}" src="{{elemSrc}}"></gh-cards>'
        },{
            id:'icon',
            name: 'Icon',
            content: ()=>
             '<div gh-icon="psd 0fb5ff 45px none"></div>'
        },{
            id: 'no_limit',
            name: 'No Limit',
            content: ()=>
             '<gh-cards gh-field-model="field_model" gh-app-id="{{appId}}" limit-to="1000" field-id="{{fieldId}}" gh-item-id="{{itemId}}" gh-view-id="{{$parent.viewId}}" src="{{elemSrc}}"></gh-cards>'
        },{
            id:'value',
            name: 'Value',
            content: () => value
          }];
    }

    /*--------------------------  ACTION SETTINGS --------------------------------*/
    getSettings(scope) {
        return [{
            title: 'Options',
            type: 'general_setting',
            icon: 'menu',
            columns_list: [
                [{
                    type: 'ghElement',
                    property: 'data_model.app_id',
                    data_model: function () {
                        return {
                            field_name: 'App',
                            data_type: 'app',
                            data_model: {
                                current_app : false,
                                interpretation : [{
                                    src: 'form',
                                    id: 'with_text',
                                    settings:{
                                        editable: 1,
                                        show_field_name: 1,
                                        show_field: 1
                                    }
                                }]
                            }
                        };
                    }
                }, {
                    type: 'ghElement',
                    property: 'data_model.view_id',
                    onInit: function (settingScope, fieldModel) {
                        scope.$watch(function () {
                            return scope.fieldModel.data_model.app_id;
                        }, function(newValue) {
                            settingScope.field_model.data_model.app_id = newValue;
                        });
                    },
                    data_model: function (fieldModel) {
                        return {
                            data_model:{
                            app_id: fieldModel.data_model.app_id
                        },
                            field_name: 'View name',
                            name_space: 'view_name',                                                                                                                                
                            data_type: 'view_list'
                        };
                    }
                }, {
                    type: 'ghElement',
                    property: 'data_model.width_cart',
                    data_model: function () {
                        return {
                            field_name: 'Width Cart',
                            name_space: 'width_cart',              									                                                                                                  
                            data_model: {
                                options: [{
                                    name: '128px',
                                    value: '128px'
                                }, {
                                    name: '256px',
                                    value: '256px'
                                }, {
                                    name: '512px',
                                    value: '512px'
                                }, {
                                    name: '100%',
                                    value: '100%'
                                }],
                            },
                            data_type: 'text_opt'
                        };
                    }
                }, {
                    type: 'ghElement',
                    property: 'data_model.height_carts',
                    data_model: function () {
                        return {
                            field_name: 'Height Cart',
                            name_space: 'height_cart',                                
                            data_model: {
                                options: [{
                                    name: '128px',
                                    value: '128px'
                                }, {
                                    name: '256px',
                                    value: '256px'
                                }, {
                                    name: '512px',
                                    value: '512px'
                                }, {
                                    name: '100%',
                                    value: '100%'
                                }],
                            },
                            data_type: 'text_opt'
                        };
                    }
                },{
                    type: 'ghElement',
                    property: 'data_model.selected_item',
                    data_model: function () {
                      return {
                        field_name: 'Selected item',
                        name_space: 'selected_item',
                        data_type: 'boolean'
                      };
                    }
                  },{
                    type: 'ghElement',
                    property: 'data_model.itself_filter.active',
                    data_model: function () {
                        return {
                            field_name: 'Apply itself filter',
                            name_space: 'apply_itself_filter',                                                                
                            data_type: 'boolean'
                        };
                    }
                }, {
                    showIf: 'data_model.itself_filter.active',
                    type: 'ghElement',
                    property: 'data_model.itself_filter.field_id',
                    data_model: function (fieldModel) {
                        return {
                            data_model:{
                                app_id: fieldModel.data_model.app_id,
                                multiple_value: true
                            },
                            field_name: 'Field To Filter',
                            name_space: 'field_to_filter',                                                                                                
                            data_type: 'field'
                        };
                    }
                }, {
                    type: 'ghElement',
                    showIf: 'data_model.app_id',
                    property: 'data_model.cards_settings.sort_cards_field',
                    onInit: function (settingScope, fieldModel) {
                        scope.$watch(function () {
                            return scope.fieldModel.data_model.app_id;
                        }, function(newValue) {
                            settingScope.field_model.data_model.app_id = newValue;
                        });
                    },
                    data_model: function (fieldModel) {
                        return {
                            data_model:{
                            app_id: fieldModel.data_model.app_id
                        },
                            field_name: 'Sort cards by:',
                            name_space: 'sort_cards_by',                                                                                                                                
                            data_type: 'field'
                        };
                    }
                },{
                    type: 'ghElement',
                    property: 'data_model.cards_settings.items_order',
                    data_model: function (fieldModel) {

                      return {
                        data_model:{
                          options: [
                            {name: 'Ascending', value: 0},
                            {name: 'Descending', value: 1}
                          ]
                        },
                        field_name: 'Items order',
                        name_space: 'items_order',
                        data_type: 'text_opt'
                      };
                    }
                },{
                    type: 'ghElement',
                    property: 'data_model.cards_settings.action',
                    data_model: function () {
                        return {
                            data_model:{
                                options:[{
                                    name: 'Open item',
                                    value: 'open_item'
                                },{
                                  name: 'Send Message',
                                  value: 'send_message'
                                },
                                                                    {
                                    name: 'View dialog',
                                    value: 'view_dialog'
                                  }]
                            },
                            field_name: 'card_action',
                                                            name_space: 'card_action',                                                                                                                                                                
                            data_type: 'text_opt'
                        };
                    }
                }, {
                    type: 'ghElement',
                    property: 'data_model.cards_settings.view_id',
                    onInit: function (settingScope) {
                        scope.$watch(function () {
                            return scope.fieldModel.data_model.app_id;
                        }, function(newValue) {
                            settingScope.field_model.data_model.app_id = newValue;
                        });
                    },
                    data_model: function (fieldModel) {
                        return {
                            data_model:{
                                app_id: fieldModel.data_model.app_id
                            },
                            field_name: 'View name',
                                                            name_space: 'view_name',                                                                                                                                                                                                
                            data_type: 'view_list'
                        };
                    }
                },{
                  type: 'ghElement',
                  property: 'data_model.send_message.app_id',
                  data_model: function () {
                      return {
                          field_name: 'Application',
                          name_space: 'application',
                          data_type: 'app',
                          data_model: {
                              current_app: false,
                              interpretation: [{
                                  src: 'form',
                                  id: 'with_text',
                                  settings: {
                                      editable: 1,
                                      show_field_name: 1,
                                      show_field: 1
                                  }
                              }]
                          }
                      };
                  }
              },{
                type: 'ghElement',
                property: 'data_model.send_message.field_id',
                onInit: function (settingScope, fieldModel) {
                    scope.$watch(function () {
                        return  scope.fieldModel.data_model.send_message ? scope.fieldModel.data_model.send_message.app_id: '';
                    }, function (newValue) {
                        settingScope.field_model.data_model.app_id = newValue;
                    });
                },
                data_model: function (fieldModel) {
                    return {
                        data_model: {
                            app_id: fieldModel.data_model.send_message ? fieldModel.data_model.send_message.app_id: '',
                        },
                        field_name: 'Field Send Message',
                        name_space: 'field_send_message',
                        data_type: 'field'
                    };
                }
            }
              ], [
                {
                title: 'Table Groupe',
                type: 'header'
              },
              {
                type: 'ghElement',
                property: 'data_model.field_groupe',
                onInit: function (settingScope, fieldModel) {
                    scope.$watch(function () {
                        return scope.fieldModel.data_model.app_id;
                    }, function (newValue) {
                        settingScope.field_model.data_model.app_id = newValue;
                    });
                },
                data_model: function (fieldModel) {
                    return {
                        data_model: {
                            app_id: fieldModel.data_model.app_id,
                            multiple_value: true
                        },
                        field_name: 'Groupe Field',
                        name_space: 'groupe_field',
                        data_type: 'field'
                    };
                }
            },{
                    title: 'Cards Filter',
                    type: 'header'
                },{
                    type: 'html',

                    onInit: function (settingScope) {
                        scope.$watch(function () {
                            return scope.fieldModel.data_model.app_id;
                        }, function(newValue) {
                            settingScope.field_model.recipient.app_id = newValue;
                        });
                    },
                    data_model: function (fieldModel) {
                        return {
                            recipient:{
                                app_id: fieldModel.data_model.app_id
                            }
                        };
                    },
                    control: '<gh-filter gh-filter-data-model="field_model" filter-list="fieldModel.data_model.filters_list" gh-mode="variable"></gh-filter>'
                }
              ]
            ]
        },{
            title: 'Style',
            icon: 'eye',
            type: 'interpretation_setting',
            columns_list: [
              [
                {
                  type: 'ghElement',
                  property: 'interpreter.settings.typeInterpretation',
                  data_model: function () {
                    return {
                      data_model:{
                      options:[{
                          name: 'Document',
                          value: 'document'
                        },
                        {
                          name: 'Table',
                          value: 'table'
                      },{
                          name: 'Form',
                          value: 'form'
                    }]
                      },
                      field_name: 'Interpretation Type',
                      name_space: 'interpretation_type',
                      data_type: 'text_opt'
                    };
                    }
                }
              ]
            ]
          }];
    }
}


//-- Export to angular environment
angular.module('cardsData', [])

.factory('cards', function($q) {
    const cardsData = new CardsData();

    return {
        /*------------------------------- WINDOW HTML TEMPLATE --------------------------------------*/
        getWindowHTML: function(scope) {},

        /*------------------------------- ACTION SCOPE --------------------------------------*/
        getActionScope: function(scope) {
            var deferred = $q.defer();

            scope.action = {};
            deferred.resolve();

            return deferred.promise;
        },

        /*----------------------------- RUN ACTION -------------------------*/
        runAction: function(scope){
            return '';
        },

        getTemplate: function () {
            return cardsData.getTemplate()
        },

        getSettings: function (scope) {
            return cardsData.getSettings(scope)
        },

        getInterpretation: function (gudhub, value) {
            return cardsData.getInterpretation(gudhub, value)
        }
    };
});
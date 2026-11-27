/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = new Collection({
    "createRule": null,
    "deleteRule": null,
    "fields": [
      {
        "autogeneratePattern": "[a-z0-9]{15}",
        "help": "",
        "hidden": false,
        "id": "text3208210256",
        "max": 15,
        "min": 15,
        "name": "id",
        "pattern": "^[a-z0-9]+$",
        "presentable": false,
        "primaryKey": true,
        "required": true,
        "system": true,
        "type": "text"
      },
      {
        "cascadeDelete": false,
        "collectionId": "pbc_3071488795",
        "help": "",
        "hidden": false,
        "id": "relation3543717251",
        "maxSelect": 1,
        "minSelect": 0,
        "name": "equipment",
        "presentable": false,
        "required": true,
        "system": false,
        "type": "relation"
      },
      {
        "cascadeDelete": false,
        "collectionId": "pbc_2037756359",
        "help": "",
        "hidden": false,
        "id": "relation3683667380",
        "maxSelect": 1,
        "minSelect": 0,
        "name": "borrower",
        "presentable": false,
        "required": true,
        "system": false,
        "type": "relation"
      },
      {
        "help": "",
        "hidden": false,
        "id": "date2983371524",
        "max": "",
        "min": "",
        "name": "borrowed_at",
        "presentable": false,
        "required": true,
        "system": false,
        "type": "date"
      },
      {
        "help": "",
        "hidden": false,
        "id": "date1393109448",
        "max": "",
        "min": "",
        "name": "returned_at",
        "presentable": false,
        "required": false,
        "system": false,
        "type": "date"
      }
    ],
    "id": "pbc_1233449815",
    "indexes": [],
    "listRule": "@request.auth.id != \"\" && borrower = @request.auth.id",
    "name": "loans",
    "system": false,
    "type": "base",
    "updateRule": null,
    "viewRule": "@request.auth.id != \"\" && borrower = @request.auth.id"
  });

  return app.save(collection);
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_1233449815");

  return app.delete(collection);
})

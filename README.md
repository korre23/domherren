# domherren
{
  "rules": {
    ".read": false,
    ".write": false,
    "topp": {
      ".read": true,
      "$id": {
        ".write": "newData.exists()",
        ".validate": "$id.matches(/^[a-z0-9]{12}$/) && newData.hasChildren(['namn', 'poang', 'tid'])",
        "namn": { ".validate": "newData.isString() && newData.val().length >= 1 && newData.val().length <= 12" },
        "poang": { ".validate": "newData.isNumber() && newData.val() >= 1 && newData.val() <= 100000 && newData.val() % 1 === 0 && (!data.exists() || newData.val() >= data.val())" },
        "tid": { ".validate": "newData.val() === now" },
        "$annat": { ".validate": false }
      }
    }
  }
}

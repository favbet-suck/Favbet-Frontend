# CMS payment config
## Main properties list
- `name` - ps name in the carousel below the icon
- `icon` - provide path to icon for carousel
- `icon-dark` - provide path to icon for carousel in dark mode
- `deposit` - indicates section for deposit specific configs
- `withdraw` - indicates section for withdrawal specific configs

Next properties are section dependent so should be placed to the specific `deposit` or `withdraw` section.

- `tax` - container for fee related properties (example - `amount`: 1.5%, `type`: Instant)
- `preset` - provides list of amount presets values

## How to add config for new service ID
- First of all, there should be added target **SID** for particular payment system *(for example - 106 for Skrill)* in the CMS config to the following section - `settings → otherSettings → paymentServicesDescription`:
  ```
  "paymentServicesDescription": {
    "106": {}
  }
  ```
  *Now the payment system appears in the carousel, in case of target SID already available via the back-end config.*  

- Then, payment system config can be extended with other properties. Let's add icon for the carousel item by adding the property `icon` and specify the path to it:
  ```
  "paymentServicesDescription": {
    "106": {
      "icon": "/minio/native/screens/balance/monowallet/skrill.png",
      "icon-dark": "/minio/native/screens/balance/monowallet/skrill.png",
    }
  }
  ```
  Also it's possible to specify icon for dark theme by adding similar property - `icon-dark` as in the example above.
- Usually the carousel item should be customized by adding the `name` property, the value of which will be visible just below the icon.
  ```
  "paymentServicesDescription": {
    "106": {
      "name": "Skrill",
      "icon": "/minio/native/screens/balance/monowallet/skrill.png",
      "icon-dark": "/minio/native/screens/balance/monowallet/skrill.png",
    }
  }
  ```
- the next properties will affect the display of components inside payment forms. There should be used `deposit` section for customize deposit form and `withdraw` section for withdraw form accordingly.
  ```
  "paymentServicesDescription": {
    "106": {
      "name": "Skrill",
      "icon": "/minio/native/screens/balance/monowallet/skrill.png",
      "icon-dark": "/minio/native/screens/balance/monowallet/skrill.png",
      "deposit": {},
      "withdraw": {}
    }
  }
  ```
- For example, adding the `preset` property to the `deposit` section will cause a list of corresponding presets to appear in the deposit form.
  ```
  "paymentServicesDescription": {
    "106": {
      "name": "Skrill",
      "icon": "/minio/native/screens/balance/monowallet/skrill.png",
      "icon-dark": "/minio/native/screens/balance/monowallet/skrill.png",
      "deposit": {
          "preset": [
            10,
            50,
            100,
            500
          ]
      },
      "withdraw": {}
    }
  }
  ```
- Also can be added **fee** component with different values for each (deposit or withdraw) section via the `tax` property. And final config for ps will looks like this:
  ```
  "paymentServicesDescription": {
    "106": {
      "name": "Skrill",
      "icon": "/minio/native/screens/balance/monowallet/skrill.png",
      "icon-dark": "/minio/native/screens/balance/monowallet/skrill.png",
      "deposit": {
          "preset": [
            10,
            50,
            100,
            500
          ],
          "tax": {
            "amount": "0%",
            "type": "Instant"
          }
      },
      "withdraw": {
          "tax": {
            "amount": "0%"
          }
      }
    }
  }
  ```
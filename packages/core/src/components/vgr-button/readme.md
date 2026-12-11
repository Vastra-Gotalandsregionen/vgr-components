# my-component

<!-- Auto Generated Below -->


## Properties

| Property               | Attribute                 | Description | Type                              | Default     |
| ---------------------- | ------------------------- | ----------- | --------------------------------- | ----------- |
| `disabled`             | `disabled`                |             | `boolean`                         | `false`     |
| `icon`                 | `icon`                    |             | `string`                          | `undefined` |
| `srOnlyDisabledReason` | `sr-only-disabled-reason` |             | `string`                          | `undefined` |
| `text` _(required)_    | `text`                    |             | `string`                          | `undefined` |
| `type`                 | `type`                    |             | `"button" \| "reset" \| "submit"` | `'button'`  |
| `variant`              | `variant`                 |             | `"primary" \| "secondary"`        | `'primary'` |
| `vgrAriaLabel`         | `vgr-aria-label`          |             | `string`                          | `undefined` |


## Events

| Event      | Description | Type                |
| ---------- | ----------- | ------------------- |
| `vgrClick` |             | `CustomEvent<void>` |


## Dependencies

### Used by

 - [vgr-file-upload](../vgr-file-upload)

### Depends on

- [vgr-icon](../vgr-icon)

### Graph
```mermaid
graph TD;
  vgr-button --> vgr-icon
  vgr-file-upload --> vgr-button
  style vgr-button fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*

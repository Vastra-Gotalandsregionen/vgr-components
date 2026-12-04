import { Component, Host, h } from '@stencil/core';

let idCount = 0;

@Component({
  tag: 'vgr-file-upload',
  scoped: true,
})
export class VgrFileUpload {
  private readonly componentId = `vgr-file-upload-${idCount++}`;

  render() {
    return <Host id={this.componentId}></Host>;
  }
}

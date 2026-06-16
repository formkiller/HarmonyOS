/*
 * Select View Component (Filter Bar)
 */

import { LAYOUT_WIDTH_OR_HEIGHT, NORMAL_FONT_SIZE } from '../common/CommonConstants';
import { ListDataSource } from '../viewmodel/ListDataSource';

@Component
export default struct SelectView {
  @Consume goodsListData: ListDataSource;
  @State selectedIndex: number = 0;
  private sortOptions: string[] = ['综合', '价格升序', '价格降序'];

  build() {
    Row() {
      ForEach(this.sortOptions, (item: string, index: number) => {
        Text(item)
          .fontSize(NORMAL_FONT_SIZE)
          .fontColor(this.selectedIndex === index ? $r('app.color.freshRed') : $r('app.color.text_primary'))
          .fontWeight(this.selectedIndex === index ? FontWeight.Bold : FontWeight.Normal)
          .onClick(() => {
            this.selectedIndex = index;
            this.goodsListData.sort(index);
          })
      })
    }
    .width(LAYOUT_WIDTH_OR_HEIGHT)
    .height(40)
    .justifyContent(FlexAlign.SpaceAround)
    .backgroundColor($r('app.color.card_background'))
    .margin({ bottom: 5 })
  }
}

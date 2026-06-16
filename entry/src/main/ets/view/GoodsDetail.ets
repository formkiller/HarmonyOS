import { GoodsListItemType } from '../viewmodel/InitialData';
import { common } from '@kit.AbilityKit';
import { CartModel } from '../viewmodel/CartModel';
import promptAction from '@ohos.promptAction';

@Component
export default struct GoodsDetail {
  @State item: GoodsListItemType | undefined = undefined;
  @State showQuantityDialog: boolean = false;
  @State selectedQuantity: number = 1;
  
  @Consume('pageStack') pageStack: NavPathStack;

  build() {
    NavDestination() {
      Stack({ alignContent: Alignment.Bottom }) {
        // Main Scrollable Content
        Scroll() {
          Column() {
             // 1. Hero Image
             Image(this.item?.goodsImg)
               .width('100%')
               .aspectRatio(1)
               .objectFit(ImageFit.Cover)
               .geometryTransition(this.item?.id, { follow: true })
               .expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP])
             
             // 2. Price & Info Section
             Column() {
                // Price Row
                Row() {
                  Text('¥')
                    .fontSize(14)
                    .fontColor($r('app.color.freshRed'))
                    .baselineOffset(-2)
                  Text((this.item?.priceVal || 0).toString())
                    .fontSize(24)
                    .fontWeight(FontWeight.Bold)
                    .fontColor($r('app.color.freshRed'))
                  Text('.00')
                    .fontSize(14)
                    .fontColor($r('app.color.freshRed'))
                    .baselineOffset(-2)
                  
                  Blank()
                  
                  Text(this.item?.reviewCount + '条评价 | ' + this.item?.positiveRate + '%好评')
                    .fontSize(12)
                    .fontColor($r('app.color.text_secondary'))
                }
                .width('100%')
                .alignItems(VerticalAlign.Bottom)
                .margin({ bottom: 10 })

                // Title
                Text(this.item?.title)
                  .fontSize(16)
                  .fontWeight(FontWeight.Bold)
                  .fontColor($r('app.color.text_primary'))
                  .maxLines(2)
                  .textOverflow({ overflow: TextOverflow.Ellipsis })
                  .margin({ bottom: 8 })

                // Tags
                Row() {
                  Text('顺丰包邮')
                    .fontSize(10)
                    .fontColor('#FF6600')
                    .padding({ left: 4, right: 4, top: 2, bottom: 2 })
                    .border({ width: 1, color: '#FF6600', radius: 4 })
                    .margin({ right: 6 })
                  
                  Text('极速发货')
                    .fontSize(10)
                    .fontColor('#FF6600')
                    .padding({ left: 4, right: 4, top: 2, bottom: 2 })
                    .border({ width: 1, color: '#FF6600', radius: 4 })
                }
                .width('100%')
             }
             .padding(16)
             .backgroundColor($r('app.color.card_background'))
             .borderRadius({ bottomLeft: 12, bottomRight: 12 })
             .margin({ bottom: 12 })

             // 3. Specifications
             Row() {
               Text('选择')
                 .fontSize(14)
                 .fontWeight(FontWeight.Bold)
                 .fontColor($r('app.color.text_primary'))
                 .width(40)
                Text('颜色分类，尺码')
                  .fontSize(14)
                  .fontColor($r('app.color.text_primary'))
                  .layoutWeight(1)
                  .padding({ left: 10 })
               Text('>')
                 .fontSize(14)
                 .fontColor($r('app.color.text_secondary'))
                 .margin({ left: 10 })
             }
             .padding(16)
             .width('100%')
             .backgroundColor($r('app.color.card_background'))
             .borderRadius(12)
             .margin({ bottom: 12 })

             // 4. Shop Info
             Row() {
               Image($r('app.media.icon'))
                 .width(40)
                 .height(40)
                 .borderRadius(20)
                 .margin({ right: 10 })
               
               Column() {
                 Text('官方旗舰店')
                   .fontSize(16)
                   .fontWeight(FontWeight.Medium)
                   .fontColor($r('app.color.text_primary'))
                 Text('天猫 5年老店')
                    .fontSize(12)
                    .fontColor($r('app.color.text_secondary'))
                    .margin({ top: 4 })
               }
               .layoutWeight(1)
               .alignItems(HorizontalAlign.Start)

               Button('进店逛逛')
                 .fontSize(12)
                 .height(28)
                 .backgroundColor(Color.Transparent)
                 .fontColor('#FF0033')
                 .border({ width: 1, color: '#FF0033', radius: 14 })
             }
             .padding(16)
             .width('100%')
             .backgroundColor($r('app.color.card_background'))
             .borderRadius(12)
             .margin({ bottom: 12 })

             // 5. Product Details
             Column() {
               Text('商品详情')
                 .fontSize(14)
                 .fontWeight(FontWeight.Bold)
                 .width('100%')
                 .padding({ top: 10, bottom: 10 })
                 .textAlign(TextAlign.Center)
                 
               ForEach([1, 2, 3], (index: number) => {
                  Image(this.item?.goodsImg)
                    .width('100%')
                    .height(300)
                    .objectFit(ImageFit.Cover)
                    .margin({ bottom: 0 })
               })
             }
             .backgroundColor($r('app.color.card_background'))
             .borderRadius({ topLeft: 12, topRight: 12 })
             
             Blank().height(80) 
          }
           .width('100%')
           .backgroundColor($r('app.color.page_background'))
        }
        .scrollBar(BarState.Off)
        .edgeEffect(EdgeEffect.Spring)
        .width('100%')
        .height('100%')

        // 6. Bottom Action Bar
        Row() {
          Row() {
            Column() {
              Image($r('app.media.icon'))
                .width(20).height(20)
              Text('店铺').fontSize(10).margin({ top: 2 }).fontColor($r('app.color.text_primary'))
            }.layoutWeight(1).alignItems(HorizontalAlign.Center)
            
            Column() {
               Image($r('app.media.icon'))
                .width(20).height(20)
               Text('客服').fontSize(10).margin({ top: 2 }).fontColor($r('app.color.text_primary'))
            }.layoutWeight(1).alignItems(HorizontalAlign.Center)

            Column() {
               Image($r('app.media.icon'))
                .width(20).height(20)
               Text('收藏').fontSize(10).margin({ top: 2 }).fontColor($r('app.color.text_primary'))
            }.layoutWeight(1).alignItems(HorizontalAlign.Center)
          }
          .width('40%')
          
          Row() {
            Button('加入购物车')
              .type(ButtonType.Normal)
              .backgroundColor('#FF9900')
              .fontColor(Color.White)
              .borderRadius({ topLeft: 20, bottomLeft: 20 })
              .height(40)
              .layoutWeight(1)
              .onClick(() => {
                 this.selectedQuantity = 1;
                 this.showQuantityDialog = true;
              })
            
            Button('立即购买')
              .type(ButtonType.Normal)
              .backgroundColor('#FF3300')
              .fontColor(Color.White)
              .borderRadius({ topRight: 20, bottomRight: 20 })
              .height(40)
              .layoutWeight(1)
              .onClick(() => {
                  promptAction.showToast({ message: '即将跳转支付...' });
              })
          }
          .width('60%')
          .padding({ right: 10 })
        }
        .width('100%')
        .height(60)
        .backgroundColor($r('app.color.card_background'))
        .border({ width: { top: 0.5 }, color: '#EEE' })
        .padding({ bottom: 10 })
        .expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.BOTTOM])

        // 7. Back Button
        Row() {
           Button({ type: ButtonType.Circle }) {
             Image($r('app.media.icon'))
               .width(20)
               .height(20)
               .padding(2)
               .fillColor(Color.White)
           }
           .width(40)
           .height(40)
           .backgroundColor('#88000000')
           .onClick(() => {
             this.pageStack.pop();
           })
        }
        .position({ x: 10, y: 10 })
        .zIndex(999)
        .expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP])

        // 8. Quantity Selection Dialog (Modal)
        if (this.showQuantityDialog) {
          Column() {
            // Backdrop
            Column()
              .width('100%')
              .height('100%')
              .backgroundColor('#88000000')
              .onClick(() => {
                this.showQuantityDialog = false;
              })
          }
          .width('100%')
          .height('100%')
          .position({ x: 0, y: 0 })
          .zIndex(1000)

          // Dialog Content
          Column() {
            // Header with product info
            Row() {
              Image(this.item?.goodsImg)
                .width(80)
                .height(80)
                .borderRadius(8)
              
              Column() {
                Text('¥' + (this.item?.priceVal || 0))
                  .fontSize(20)
                  .fontColor($r('app.color.freshRed'))
                  .fontWeight(FontWeight.Bold)
                
                Text('库存充足')
                  .fontSize(12)
                  .fontColor($r('app.color.text_secondary'))
                  .margin({ top: 5 })
              }
              .alignItems(HorizontalAlign.Start)
              .padding({ left: 15 })
              .layoutWeight(1)
              
              // Close button
              Button('×')
                .type(ButtonType.Circle)
                .width(30)
                .height(30)
                .fontSize(20)
                .fontColor($r('app.color.text_secondary'))
                .backgroundColor(Color.Transparent)
                .onClick(() => {
                  this.showQuantityDialog = false;
                })
            }
            .width('100%')
            .padding(15)

            Divider().color('#EEE')

            // Quantity selector
            Row() {
              Text('数量')
                .fontSize(16)
                .fontColor($r('app.color.text_primary'))
              
              Blank()
              
              Row() {
                Button('-')
                  .type(ButtonType.Circle)
                  .width(36)
                  .height(36)
                  .fontSize(20)
                  .fontColor(this.selectedQuantity <= 1 ? $r('app.color.text_secondary') : $r('app.color.text_primary'))
                  .backgroundColor($r('app.color.page_background'))
                  .onClick(() => {
                    if (this.selectedQuantity > 1) {
                      this.selectedQuantity -= 1;
                    }
                  })
                
                Text(this.selectedQuantity.toString())
                  .fontSize(18)
                  .fontWeight(FontWeight.Medium)
                  .fontColor($r('app.color.text_primary'))
                  .width(60)
                  .textAlign(TextAlign.Center)
                
                Button('+')
                  .type(ButtonType.Circle)
                  .width(36)
                  .height(36)
                  .fontSize(20)
                  .fontColor($r('app.color.text_primary'))
                  .backgroundColor($r('app.color.page_background'))
                  .onClick(() => {
                    if (this.selectedQuantity < 99) {
                      this.selectedQuantity += 1;
                    }
                  })
              }
              .alignItems(VerticalAlign.Center)
            }
            .width('100%')
            .padding(20)

            // Confirm button
            Button('确定 (共¥' + (this.item?.priceVal || 0) * this.selectedQuantity + ')')
              .type(ButtonType.Normal)
              .width('90%')
              .height(44)
              .backgroundColor('#FF9900')
              .fontColor(Color.White)
              .fontSize(16)
              .borderRadius(22)
              .margin({ top: 10, bottom: 20 })
              .onClick(() => {
                if (this.item) {
                  CartModel.addToCart(this.item, this.selectedQuantity);
                  this.showQuantityDialog = false;
                  promptAction.showToast({ 
                    message: '已加入购物车 x' + this.selectedQuantity 
                  });
                }
              })
          }
          .width('100%')
          .backgroundColor($r('app.color.card_background'))
          .borderRadius({ topLeft: 20, topRight: 20 })
          .position({ x: 0, y: '60%' })
          .zIndex(1001)
        }
      }
      .width('100%')
      .height('100%')
      .backgroundColor($r('app.color.page_background'))
    }
    .hideTitleBar(true)
  }
}

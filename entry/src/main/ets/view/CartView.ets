 import { GoodsListItemType } from '../viewmodel/InitialData';
import { CartModel, CartItemType } from '../viewmodel/CartModel';
import { LAYOUT_WIDTH_OR_HEIGHT, NORMAL_FONT_SIZE } from '../common/CommonConstants';

@Component
export default struct CartView {
  @StorageLink('cartList') cartList: CartItemType[] = [];

  build() {
    Column() {
      // Title with total count
      Row() {
        Text('购物车')
          .fontSize(20)
          .fontWeight(FontWeight.Bold)
          .fontColor($r('app.color.text_primary'))
        
        Text(' (' + this.getTotalCount() + '件)')
          .fontSize(16)
          .fontColor($r('app.color.text_secondary'))
        
        Blank()
        
        if (this.cartList.length > 0) {
          Text('清空')
            .fontSize(14)
            .fontColor($r('app.color.freshRed'))
            .onClick(() => {
              CartModel.clearCart();
            })
        }
      }
      .width('100%')
      .padding(15)
      .backgroundColor($r('app.color.card_background'))

      if (this.cartList.length === 0) {
        Column() {
          Text('🛒')
            .fontSize(60)
            .margin({ bottom: 10 })
          Text('购物车是空的')
            .fontSize(NORMAL_FONT_SIZE)
            .fontColor($r('app.color.text_secondary'))
          Text('快去挑选商品吧~')
            .fontSize(12)
            .fontColor($r('app.color.text_secondary'))
            .margin({ top: 5 })
        }
        .width('100%')
        .layoutWeight(1)
        .justifyContent(FlexAlign.Center)
      } else {
        // 商品列表
        List() {
          ForEach(this.cartList, (cartItem: CartItemType) => {
            ListItem() {
              Row() {
                // 商品图片
                Image(cartItem.goods.goodsImg)
                  .width(80)
                  .height(80)
                  .borderRadius(8)
                
                // 商品信息
                Column() {
                  Text(cartItem.goods.title)
                    .fontSize(14)
                    .maxLines(2)
                    .textOverflow({ overflow: TextOverflow.Ellipsis })
                    .fontColor($r('app.color.text_primary'))
                  
                  Blank()
                  
                  Row() {
                    Text('¥' + cartItem.goods.priceVal)
                      .fontSize(16)
                      .fontColor($r('app.color.freshRed'))
                      .fontWeight(FontWeight.Bold)
                    
                    Blank()
                    
                    // 数量调整器
                    Row() {
                      // 减号按钮
                      Button('-')
                        .type(ButtonType.Circle)
                        .width(28)
                        .height(28)
                        .fontSize(18)
                        .fontColor(cartItem.quantity <= 1 ? $r('app.color.text_secondary') : $r('app.color.text_primary'))
                        .backgroundColor($r('app.color.page_background'))
                        .onClick(() => {
                          CartModel.decreaseQuantity(cartItem.goods.id);
                        })
                      
                      // 数量显示
                      Text(cartItem.quantity.toString())
                        .fontSize(16)
                        .fontWeight(FontWeight.Medium)
                        .fontColor($r('app.color.text_primary'))
                        .width(40)
                        .textAlign(TextAlign.Center)
                      
                      // 加号按钮
                      Button('+')
                        .type(ButtonType.Circle)
                        .width(28)
                        .height(28)
                        .fontSize(18)
                        .fontColor($r('app.color.text_primary'))
                        .backgroundColor($r('app.color.page_background'))
                        .onClick(() => {
                          CartModel.increaseQuantity(cartItem.goods.id);
                        })
                    }
                    .alignItems(VerticalAlign.Center)
                  }
                  .width('100%')
                  .alignItems(VerticalAlign.Center)
                }
                .layoutWeight(1)
                .height(80)
                .padding({ left: 10 })
                .alignItems(HorizontalAlign.Start)
              }
              .width('100%')
              .padding(12)
              .backgroundColor($r('app.color.card_background'))
              .borderRadius(12)
              .margin({ bottom: 10 })
            }
            .swipeAction({
              end: this.DeleteButton(cartItem.goods.id)
            })
          })
        }
        .width('100%')
        .layoutWeight(1)
        .padding(10)

        // 底部结算栏
        Row() {
          Row() {
            Text('合计: ')
              .fontSize(14)
              .fontColor($r('app.color.text_primary'))
            Text('¥' + this.getTotalPrice())
              .fontSize(20)
              .fontColor($r('app.color.freshRed'))
              .fontWeight(FontWeight.Bold)
          }
          .layoutWeight(1)
          .padding({ left: 15 })

          Button('去结算 (' + this.getTotalCount() + ')')
            .type(ButtonType.Normal)
            .backgroundColor($r('app.color.freshRed'))
            .fontColor(Color.White)
            .fontSize(16)
            .height(44)
            .borderRadius(22)
            .padding({ left: 30, right: 30 })
        }
        .width('100%')
        .height(60)
        .backgroundColor($r('app.color.card_background'))
        .padding({ right: 15 })
      }
    }
    .width(LAYOUT_WIDTH_OR_HEIGHT)
    .height(LAYOUT_WIDTH_OR_HEIGHT)
    .backgroundColor($r('app.color.page_background'))
  }

  @Builder
  DeleteButton(itemId: string) {
    Row() {
      Button('删除')
        .type(ButtonType.Normal)
        .backgroundColor($r('app.color.freshRed'))
        .fontColor(Color.White)
        .width(80)
        .height(60)
        .onClick(() => {
          CartModel.removeFromCart(itemId);
        })
    }
  }

  // 获取商品总数
  getTotalCount(): number {
    return this.cartList.reduce((total, item) => total + item.quantity, 0);
  }

  // 获取总价
  getTotalPrice(): number {
    return this.cartList.reduce((total, item) => total + item.goods.priceVal * item.quantity, 0);
  }
}

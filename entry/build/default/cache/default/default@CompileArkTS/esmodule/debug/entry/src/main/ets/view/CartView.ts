if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface CartView_Params {
    cartList?: CartItemType[];
}
import { CartModel } from "@bundle:com.example.list_harmony/entry/ets/viewmodel/CartModel";
import type { CartItemType } from "@bundle:com.example.list_harmony/entry/ets/viewmodel/CartModel";
import { LAYOUT_WIDTH_OR_HEIGHT, NORMAL_FONT_SIZE } from "@bundle:com.example.list_harmony/entry/ets/common/CommonConstants";
export default class CartView extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__cartList = this.createStorageLink('cartList', [], "cartList");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: CartView_Params) {
    }
    updateStateVars(params: CartView_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__cartList.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__cartList.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __cartList: ObservedPropertyAbstractPU<CartItemType[]>;
    get cartList() {
        return this.__cartList.get();
    }
    set cartList(newValue: CartItemType[]) {
        this.__cartList.set(newValue);
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width(LAYOUT_WIDTH_OR_HEIGHT);
            Column.height(LAYOUT_WIDTH_OR_HEIGHT);
            Column.backgroundColor({ "id": 16777250, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // Title with total count
            Row.create();
            // Title with total count
            Row.width('100%');
            // Title with total count
            Row.padding(15);
            // Title with total count
            Row.backgroundColor({ "id": 16777249, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('购物车');
            Text.fontSize(20);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor({ "id": 16777252, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(' (' + this.getTotalCount() + '件)');
            Text.fontSize(16);
            Text.fontColor({ "id": 16777253, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.cartList.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('清空');
                        Text.fontSize(14);
                        Text.fontColor({ "id": 16777238, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                        Text.onClick(() => {
                            CartModel.clearCart();
                        });
                    }, Text);
                    Text.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        // Title with total count
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.cartList.length === 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.width('100%');
                        Column.layoutWeight(1);
                        Column.justifyContent(FlexAlign.Center);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('🛒');
                        Text.fontSize(60);
                        Text.margin({ bottom: 10 });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('购物车是空的');
                        Text.fontSize(NORMAL_FONT_SIZE);
                        Text.fontColor({ "id": 16777253, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('快去挑选商品吧~');
                        Text.fontSize(12);
                        Text.fontColor({ "id": 16777253, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                        Text.margin({ top: 5 });
                    }, Text);
                    Text.pop();
                    Column.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 商品列表
                        List.create();
                        // 商品列表
                        List.width('100%');
                        // 商品列表
                        List.layoutWeight(1);
                        // 商品列表
                        List.padding(10);
                    }, List);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const cartItem = _item;
                            {
                                const itemCreation = (elmtId, isInitialRender) => {
                                    ViewStackProcessor.StartGetAccessRecordingFor(elmtId);
                                    ListItem.create(deepRenderFunction, true);
                                    if (!isInitialRender) {
                                        ListItem.pop();
                                    }
                                    ViewStackProcessor.StopGetAccessRecording();
                                };
                                const itemCreation2 = (elmtId, isInitialRender) => {
                                    ListItem.create(deepRenderFunction, true);
                                    ListItem.swipeAction({
                                        end: this.DeleteButton.bind(this, cartItem.goods.id)
                                    });
                                };
                                const deepRenderFunction = (elmtId, isInitialRender) => {
                                    itemCreation(elmtId, isInitialRender);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Row.create();
                                        Row.width('100%');
                                        Row.padding(12);
                                        Row.backgroundColor({ "id": 16777249, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                                        Row.borderRadius(12);
                                        Row.margin({ bottom: 10 });
                                    }, Row);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        // 商品图片
                                        Image.create(cartItem.goods.goodsImg);
                                        // 商品图片
                                        Image.width(80);
                                        // 商品图片
                                        Image.height(80);
                                        // 商品图片
                                        Image.borderRadius(8);
                                    }, Image);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        // 商品信息
                                        Column.create();
                                        // 商品信息
                                        Column.layoutWeight(1);
                                        // 商品信息
                                        Column.height(80);
                                        // 商品信息
                                        Column.padding({ left: 10 });
                                        // 商品信息
                                        Column.alignItems(HorizontalAlign.Start);
                                    }, Column);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create(cartItem.goods.title);
                                        Text.fontSize(14);
                                        Text.maxLines(2);
                                        Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                                        Text.fontColor({ "id": 16777252, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                                    }, Text);
                                    Text.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Blank.create();
                                    }, Blank);
                                    Blank.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Row.create();
                                        Row.width('100%');
                                        Row.alignItems(VerticalAlign.Center);
                                    }, Row);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create('¥' + cartItem.goods.priceVal);
                                        Text.fontSize(16);
                                        Text.fontColor({ "id": 16777238, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                                        Text.fontWeight(FontWeight.Bold);
                                    }, Text);
                                    Text.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Blank.create();
                                    }, Blank);
                                    Blank.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        // 数量调整器
                                        Row.create();
                                        // 数量调整器
                                        Row.alignItems(VerticalAlign.Center);
                                    }, Row);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        // 减号按钮
                                        Button.createWithLabel('-');
                                        // 减号按钮
                                        Button.type(ButtonType.Circle);
                                        // 减号按钮
                                        Button.width(28);
                                        // 减号按钮
                                        Button.height(28);
                                        // 减号按钮
                                        Button.fontSize(18);
                                        // 减号按钮
                                        Button.fontColor(cartItem.quantity <= 1 ? { "id": 16777253, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" } : { "id": 16777252, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                                        // 减号按钮
                                        Button.backgroundColor({ "id": 16777250, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                                        // 减号按钮
                                        Button.onClick(() => {
                                            CartModel.decreaseQuantity(cartItem.goods.id);
                                        });
                                    }, Button);
                                    // 减号按钮
                                    Button.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        // 数量显示
                                        Text.create(cartItem.quantity.toString());
                                        // 数量显示
                                        Text.fontSize(16);
                                        // 数量显示
                                        Text.fontWeight(FontWeight.Medium);
                                        // 数量显示
                                        Text.fontColor({ "id": 16777252, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                                        // 数量显示
                                        Text.width(40);
                                        // 数量显示
                                        Text.textAlign(TextAlign.Center);
                                    }, Text);
                                    // 数量显示
                                    Text.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        // 加号按钮
                                        Button.createWithLabel('+');
                                        // 加号按钮
                                        Button.type(ButtonType.Circle);
                                        // 加号按钮
                                        Button.width(28);
                                        // 加号按钮
                                        Button.height(28);
                                        // 加号按钮
                                        Button.fontSize(18);
                                        // 加号按钮
                                        Button.fontColor({ "id": 16777252, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                                        // 加号按钮
                                        Button.backgroundColor({ "id": 16777250, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                                        // 加号按钮
                                        Button.onClick(() => {
                                            CartModel.increaseQuantity(cartItem.goods.id);
                                        });
                                    }, Button);
                                    // 加号按钮
                                    Button.pop();
                                    // 数量调整器
                                    Row.pop();
                                    Row.pop();
                                    // 商品信息
                                    Column.pop();
                                    Row.pop();
                                    ListItem.pop();
                                };
                                this.observeComponentCreation2(itemCreation2, ListItem);
                                ListItem.pop();
                            }
                        };
                        this.forEachUpdateFunction(elmtId, this.cartList, forEachItemGenFunction);
                    }, ForEach);
                    ForEach.pop();
                    // 商品列表
                    List.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 底部结算栏
                        Row.create();
                        // 底部结算栏
                        Row.width('100%');
                        // 底部结算栏
                        Row.height(60);
                        // 底部结算栏
                        Row.backgroundColor({ "id": 16777249, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                        // 底部结算栏
                        Row.padding({ right: 15 });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.layoutWeight(1);
                        Row.padding({ left: 15 });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('合计: ');
                        Text.fontSize(14);
                        Text.fontColor({ "id": 16777252, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('¥' + this.getTotalPrice());
                        Text.fontSize(20);
                        Text.fontColor({ "id": 16777238, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                        Text.fontWeight(FontWeight.Bold);
                    }, Text);
                    Text.pop();
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Button.createWithLabel('去结算 (' + this.getTotalCount() + ')');
                        Button.type(ButtonType.Normal);
                        Button.backgroundColor({ "id": 16777238, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                        Button.fontColor(Color.White);
                        Button.fontSize(16);
                        Button.height(44);
                        Button.borderRadius(22);
                        Button.padding({ left: 30, right: 30 });
                    }, Button);
                    Button.pop();
                    // 底部结算栏
                    Row.pop();
                });
            }
        }, If);
        If.pop();
        Column.pop();
    }
    DeleteButton(itemId: string, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel('删除');
            Button.type(ButtonType.Normal);
            Button.backgroundColor({ "id": 16777238, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
            Button.fontColor(Color.White);
            Button.width(80);
            Button.height(60);
            Button.onClick(() => {
                CartModel.removeFromCart(itemId);
            });
        }, Button);
        Button.pop();
        Row.pop();
    }
    // 获取商品总数
    getTotalCount(): number {
        return this.cartList.reduce((total, item) => total + item.quantity, 0);
    }
    // 获取总价
    getTotalPrice(): number {
        return this.cartList.reduce((total, item) => total + item.goods.priceVal * item.quantity, 0);
    }
    rerender() {
        this.updateDirtyElements();
    }
}

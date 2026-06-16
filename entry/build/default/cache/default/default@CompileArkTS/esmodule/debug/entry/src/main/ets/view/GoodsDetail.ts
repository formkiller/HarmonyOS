if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface GoodsDetail_Params {
    item?: GoodsListItemType | undefined;
    showQuantityDialog?: boolean;
    selectedQuantity?: number;
    pageStack?: NavPathStack;
}
import type { GoodsListItemType } from '../viewmodel/InitialData';
import { CartModel } from "@bundle:com.example.list_harmony/entry/ets/viewmodel/CartModel";
import promptAction from "@ohos:promptAction";
export default class GoodsDetail extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__item = new ObservedPropertyObjectPU(undefined, this, "item");
        this.__showQuantityDialog = new ObservedPropertySimplePU(false, this, "showQuantityDialog");
        this.__selectedQuantity = new ObservedPropertySimplePU(1, this, "selectedQuantity");
        this.__pageStack = this.initializeConsume('pageStack', "pageStack");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: GoodsDetail_Params) {
        if (params.item !== undefined) {
            this.item = params.item;
        }
        if (params.showQuantityDialog !== undefined) {
            this.showQuantityDialog = params.showQuantityDialog;
        }
        if (params.selectedQuantity !== undefined) {
            this.selectedQuantity = params.selectedQuantity;
        }
    }
    updateStateVars(params: GoodsDetail_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__item.purgeDependencyOnElmtId(rmElmtId);
        this.__showQuantityDialog.purgeDependencyOnElmtId(rmElmtId);
        this.__selectedQuantity.purgeDependencyOnElmtId(rmElmtId);
        this.__pageStack.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__item.aboutToBeDeleted();
        this.__showQuantityDialog.aboutToBeDeleted();
        this.__selectedQuantity.aboutToBeDeleted();
        this.__pageStack.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __item: ObservedPropertyObjectPU<GoodsListItemType | undefined>;
    get item() {
        return this.__item.get();
    }
    set item(newValue: GoodsListItemType | undefined) {
        this.__item.set(newValue);
    }
    private __showQuantityDialog: ObservedPropertySimplePU<boolean>;
    get showQuantityDialog() {
        return this.__showQuantityDialog.get();
    }
    set showQuantityDialog(newValue: boolean) {
        this.__showQuantityDialog.set(newValue);
    }
    private __selectedQuantity: ObservedPropertySimplePU<number>;
    get selectedQuantity() {
        return this.__selectedQuantity.get();
    }
    set selectedQuantity(newValue: number) {
        this.__selectedQuantity.set(newValue);
    }
    private __pageStack: ObservedPropertyAbstractPU<NavPathStack>;
    get pageStack() {
        return this.__pageStack.get();
    }
    set pageStack(newValue: NavPathStack) {
        this.__pageStack.set(newValue);
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            NavDestination.create(() => {
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Stack.create({ alignContent: Alignment.Bottom });
                    Stack.width('100%');
                    Stack.height('100%');
                    Stack.backgroundColor({ "id": 16777250, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                }, Stack);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // Main Scrollable Content
                    Scroll.create();
                    // Main Scrollable Content
                    Scroll.scrollBar(BarState.Off);
                    // Main Scrollable Content
                    Scroll.edgeEffect(EdgeEffect.Spring);
                    // Main Scrollable Content
                    Scroll.width('100%');
                    // Main Scrollable Content
                    Scroll.height('100%');
                }, Scroll);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create();
                    Column.width('100%');
                    Column.backgroundColor({ "id": 16777250, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 1. Hero Image
                    Image.create(this.item?.goodsImg);
                    // 1. Hero Image
                    Image.width('100%');
                    // 1. Hero Image
                    Image.aspectRatio(1);
                    // 1. Hero Image
                    Image.objectFit(ImageFit.Cover);
                    // 1. Hero Image
                    Image.geometryTransition(this.item?.id, { follow: true });
                    // 1. Hero Image
                    Image.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP]);
                }, Image);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 2. Price & Info Section
                    Column.create();
                    // 2. Price & Info Section
                    Column.padding(16);
                    // 2. Price & Info Section
                    Column.backgroundColor({ "id": 16777249, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                    // 2. Price & Info Section
                    Column.borderRadius({ bottomLeft: 12, bottomRight: 12 });
                    // 2. Price & Info Section
                    Column.margin({ bottom: 12 });
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // Price Row
                    Row.create();
                    // Price Row
                    Row.width('100%');
                    // Price Row
                    Row.alignItems(VerticalAlign.Bottom);
                    // Price Row
                    Row.margin({ bottom: 10 });
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('¥');
                    Text.fontSize(14);
                    Text.fontColor({ "id": 16777238, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                    Text.baselineOffset(-2);
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create((this.item?.priceVal || 0).toString());
                    Text.fontSize(24);
                    Text.fontWeight(FontWeight.Bold);
                    Text.fontColor({ "id": 16777238, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('.00');
                    Text.fontSize(14);
                    Text.fontColor({ "id": 16777238, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                    Text.baselineOffset(-2);
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Blank.create();
                }, Blank);
                Blank.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(this.item?.reviewCount + '条评价 | ' + this.item?.positiveRate + '%好评');
                    Text.fontSize(12);
                    Text.fontColor({ "id": 16777253, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                }, Text);
                Text.pop();
                // Price Row
                Row.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // Title
                    Text.create(this.item?.title);
                    // Title
                    Text.fontSize(16);
                    // Title
                    Text.fontWeight(FontWeight.Bold);
                    // Title
                    Text.fontColor({ "id": 16777252, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                    // Title
                    Text.maxLines(2);
                    // Title
                    Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                    // Title
                    Text.margin({ bottom: 8 });
                }, Text);
                // Title
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // Tags
                    Row.create();
                    // Tags
                    Row.width('100%');
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('顺丰包邮');
                    Text.fontSize(10);
                    Text.fontColor('#FF6600');
                    Text.padding({ left: 4, right: 4, top: 2, bottom: 2 });
                    Text.border({ width: 1, color: '#FF6600', radius: 4 });
                    Text.margin({ right: 6 });
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('极速发货');
                    Text.fontSize(10);
                    Text.fontColor('#FF6600');
                    Text.padding({ left: 4, right: 4, top: 2, bottom: 2 });
                    Text.border({ width: 1, color: '#FF6600', radius: 4 });
                }, Text);
                Text.pop();
                // Tags
                Row.pop();
                // 2. Price & Info Section
                Column.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 3. Specifications
                    Row.create();
                    // 3. Specifications
                    Row.padding(16);
                    // 3. Specifications
                    Row.width('100%');
                    // 3. Specifications
                    Row.backgroundColor({ "id": 16777249, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                    // 3. Specifications
                    Row.borderRadius(12);
                    // 3. Specifications
                    Row.margin({ bottom: 12 });
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('选择');
                    Text.fontSize(14);
                    Text.fontWeight(FontWeight.Bold);
                    Text.fontColor({ "id": 16777252, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                    Text.width(40);
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('颜色分类，尺码');
                    Text.fontSize(14);
                    Text.fontColor({ "id": 16777252, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                    Text.layoutWeight(1);
                    Text.padding({ left: 10 });
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('>');
                    Text.fontSize(14);
                    Text.fontColor({ "id": 16777253, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                    Text.margin({ left: 10 });
                }, Text);
                Text.pop();
                // 3. Specifications
                Row.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 4. Shop Info
                    Row.create();
                    // 4. Shop Info
                    Row.padding(16);
                    // 4. Shop Info
                    Row.width('100%');
                    // 4. Shop Info
                    Row.backgroundColor({ "id": 16777249, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                    // 4. Shop Info
                    Row.borderRadius(12);
                    // 4. Shop Info
                    Row.margin({ bottom: 12 });
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Image.create({ "id": 16777246, "type": 20000, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                    Image.width(40);
                    Image.height(40);
                    Image.borderRadius(20);
                    Image.margin({ right: 10 });
                }, Image);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create();
                    Column.layoutWeight(1);
                    Column.alignItems(HorizontalAlign.Start);
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('官方旗舰店');
                    Text.fontSize(16);
                    Text.fontWeight(FontWeight.Medium);
                    Text.fontColor({ "id": 16777252, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('天猫 5年老店');
                    Text.fontSize(12);
                    Text.fontColor({ "id": 16777253, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                    Text.margin({ top: 4 });
                }, Text);
                Text.pop();
                Column.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Button.createWithLabel('进店逛逛');
                    Button.fontSize(12);
                    Button.height(28);
                    Button.backgroundColor(Color.Transparent);
                    Button.fontColor('#FF0033');
                    Button.border({ width: 1, color: '#FF0033', radius: 14 });
                }, Button);
                Button.pop();
                // 4. Shop Info
                Row.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 5. Product Details
                    Column.create();
                    // 5. Product Details
                    Column.backgroundColor({ "id": 16777249, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                    // 5. Product Details
                    Column.borderRadius({ topLeft: 12, topRight: 12 });
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('商品详情');
                    Text.fontSize(14);
                    Text.fontWeight(FontWeight.Bold);
                    Text.width('100%');
                    Text.padding({ top: 10, bottom: 10 });
                    Text.textAlign(TextAlign.Center);
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    ForEach.create();
                    const forEachItemGenFunction = _item => {
                        const index = _item;
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Image.create(this.item?.goodsImg);
                            Image.width('100%');
                            Image.height(300);
                            Image.objectFit(ImageFit.Cover);
                            Image.margin({ bottom: 0 });
                        }, Image);
                    };
                    this.forEachUpdateFunction(elmtId, [1, 2, 3], forEachItemGenFunction);
                }, ForEach);
                ForEach.pop();
                // 5. Product Details
                Column.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Blank.create();
                    Blank.height(80);
                }, Blank);
                Blank.pop();
                Column.pop();
                // Main Scrollable Content
                Scroll.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 6. Bottom Action Bar
                    Row.create();
                    // 6. Bottom Action Bar
                    Row.width('100%');
                    // 6. Bottom Action Bar
                    Row.height(60);
                    // 6. Bottom Action Bar
                    Row.backgroundColor({ "id": 16777249, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                    // 6. Bottom Action Bar
                    Row.border({ width: { top: 0.5 }, color: '#EEE' });
                    // 6. Bottom Action Bar
                    Row.padding({ bottom: 10 });
                    // 6. Bottom Action Bar
                    Row.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.BOTTOM]);
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create();
                    Row.width('40%');
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create();
                    Column.layoutWeight(1);
                    Column.alignItems(HorizontalAlign.Center);
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Image.create({ "id": 16777246, "type": 20000, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                    Image.width(20);
                    Image.height(20);
                }, Image);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('店铺');
                    Text.fontSize(10);
                    Text.margin({ top: 2 });
                    Text.fontColor({ "id": 16777252, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                }, Text);
                Text.pop();
                Column.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create();
                    Column.layoutWeight(1);
                    Column.alignItems(HorizontalAlign.Center);
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Image.create({ "id": 16777246, "type": 20000, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                    Image.width(20);
                    Image.height(20);
                }, Image);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('客服');
                    Text.fontSize(10);
                    Text.margin({ top: 2 });
                    Text.fontColor({ "id": 16777252, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                }, Text);
                Text.pop();
                Column.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create();
                    Column.layoutWeight(1);
                    Column.alignItems(HorizontalAlign.Center);
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Image.create({ "id": 16777246, "type": 20000, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                    Image.width(20);
                    Image.height(20);
                }, Image);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('收藏');
                    Text.fontSize(10);
                    Text.margin({ top: 2 });
                    Text.fontColor({ "id": 16777252, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                }, Text);
                Text.pop();
                Column.pop();
                Row.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create();
                    Row.width('60%');
                    Row.padding({ right: 10 });
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Button.createWithLabel('加入购物车');
                    Button.type(ButtonType.Normal);
                    Button.backgroundColor('#FF9900');
                    Button.fontColor(Color.White);
                    Button.borderRadius({ topLeft: 20, bottomLeft: 20 });
                    Button.height(40);
                    Button.layoutWeight(1);
                    Button.onClick(() => {
                        this.selectedQuantity = 1;
                        this.showQuantityDialog = true;
                    });
                }, Button);
                Button.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Button.createWithLabel('立即购买');
                    Button.type(ButtonType.Normal);
                    Button.backgroundColor('#FF3300');
                    Button.fontColor(Color.White);
                    Button.borderRadius({ topRight: 20, bottomRight: 20 });
                    Button.height(40);
                    Button.layoutWeight(1);
                    Button.onClick(() => {
                        promptAction.showToast({ message: '即将跳转支付...' });
                    });
                }, Button);
                Button.pop();
                Row.pop();
                // 6. Bottom Action Bar
                Row.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 7. Back Button
                    Row.create();
                    // 7. Back Button
                    Row.position({ x: 10, y: 10 });
                    // 7. Back Button
                    Row.zIndex(999);
                    // 7. Back Button
                    Row.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP]);
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Button.createWithChild({ type: ButtonType.Circle });
                    Button.width(40);
                    Button.height(40);
                    Button.backgroundColor('#88000000');
                    Button.onClick(() => {
                        this.pageStack.pop();
                    });
                }, Button);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Image.create({ "id": 16777246, "type": 20000, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                    Image.width(20);
                    Image.height(20);
                    Image.padding(2);
                    Image.fillColor(Color.White);
                }, Image);
                Button.pop();
                // 7. Back Button
                Row.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    If.create();
                    // 8. Quantity Selection Dialog (Modal)
                    if (this.showQuantityDialog) {
                        this.ifElseBranchUpdateFunction(0, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Column.create();
                                Column.width('100%');
                                Column.height('100%');
                                Column.position({ x: 0, y: 0 });
                                Column.zIndex(1000);
                            }, Column);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                // Backdrop
                                Column.create();
                                // Backdrop
                                Column.width('100%');
                                // Backdrop
                                Column.height('100%');
                                // Backdrop
                                Column.backgroundColor('#88000000');
                                // Backdrop
                                Column.onClick(() => {
                                    this.showQuantityDialog = false;
                                });
                            }, Column);
                            // Backdrop
                            Column.pop();
                            Column.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                // Dialog Content
                                Column.create();
                                // Dialog Content
                                Column.width('100%');
                                // Dialog Content
                                Column.backgroundColor({ "id": 16777249, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                                // Dialog Content
                                Column.borderRadius({ topLeft: 20, topRight: 20 });
                                // Dialog Content
                                Column.position({ x: 0, y: '60%' });
                                // Dialog Content
                                Column.zIndex(1001);
                            }, Column);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                // Header with product info
                                Row.create();
                                // Header with product info
                                Row.width('100%');
                                // Header with product info
                                Row.padding(15);
                            }, Row);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Image.create(this.item?.goodsImg);
                                Image.width(80);
                                Image.height(80);
                                Image.borderRadius(8);
                            }, Image);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Column.create();
                                Column.alignItems(HorizontalAlign.Start);
                                Column.padding({ left: 15 });
                                Column.layoutWeight(1);
                            }, Column);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create('¥' + (this.item?.priceVal || 0));
                                Text.fontSize(20);
                                Text.fontColor({ "id": 16777238, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                                Text.fontWeight(FontWeight.Bold);
                            }, Text);
                            Text.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create('库存充足');
                                Text.fontSize(12);
                                Text.fontColor({ "id": 16777253, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                                Text.margin({ top: 5 });
                            }, Text);
                            Text.pop();
                            Column.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                // Close button
                                Button.createWithLabel('×');
                                // Close button
                                Button.type(ButtonType.Circle);
                                // Close button
                                Button.width(30);
                                // Close button
                                Button.height(30);
                                // Close button
                                Button.fontSize(20);
                                // Close button
                                Button.fontColor({ "id": 16777253, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                                // Close button
                                Button.backgroundColor(Color.Transparent);
                                // Close button
                                Button.onClick(() => {
                                    this.showQuantityDialog = false;
                                });
                            }, Button);
                            // Close button
                            Button.pop();
                            // Header with product info
                            Row.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Divider.create();
                                Divider.color('#EEE');
                            }, Divider);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                // Quantity selector
                                Row.create();
                                // Quantity selector
                                Row.width('100%');
                                // Quantity selector
                                Row.padding(20);
                            }, Row);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create('数量');
                                Text.fontSize(16);
                                Text.fontColor({ "id": 16777252, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                            }, Text);
                            Text.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Blank.create();
                            }, Blank);
                            Blank.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Row.create();
                                Row.alignItems(VerticalAlign.Center);
                            }, Row);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Button.createWithLabel('-');
                                Button.type(ButtonType.Circle);
                                Button.width(36);
                                Button.height(36);
                                Button.fontSize(20);
                                Button.fontColor(this.selectedQuantity <= 1 ? { "id": 16777253, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" } : { "id": 16777252, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                                Button.backgroundColor({ "id": 16777250, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                                Button.onClick(() => {
                                    if (this.selectedQuantity > 1) {
                                        this.selectedQuantity -= 1;
                                    }
                                });
                            }, Button);
                            Button.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(this.selectedQuantity.toString());
                                Text.fontSize(18);
                                Text.fontWeight(FontWeight.Medium);
                                Text.fontColor({ "id": 16777252, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                                Text.width(60);
                                Text.textAlign(TextAlign.Center);
                            }, Text);
                            Text.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Button.createWithLabel('+');
                                Button.type(ButtonType.Circle);
                                Button.width(36);
                                Button.height(36);
                                Button.fontSize(20);
                                Button.fontColor({ "id": 16777252, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                                Button.backgroundColor({ "id": 16777250, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                                Button.onClick(() => {
                                    if (this.selectedQuantity < 99) {
                                        this.selectedQuantity += 1;
                                    }
                                });
                            }, Button);
                            Button.pop();
                            Row.pop();
                            // Quantity selector
                            Row.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                // Confirm button
                                Button.createWithLabel('确定 (共¥' + (this.item?.priceVal || 0) * this.selectedQuantity + ')');
                                // Confirm button
                                Button.type(ButtonType.Normal);
                                // Confirm button
                                Button.width('90%');
                                // Confirm button
                                Button.height(44);
                                // Confirm button
                                Button.backgroundColor('#FF9900');
                                // Confirm button
                                Button.fontColor(Color.White);
                                // Confirm button
                                Button.fontSize(16);
                                // Confirm button
                                Button.borderRadius(22);
                                // Confirm button
                                Button.margin({ top: 10, bottom: 20 });
                                // Confirm button
                                Button.onClick(() => {
                                    if (this.item) {
                                        CartModel.addToCart(ObservedObject.GetRawObject(this.item), this.selectedQuantity);
                                        this.showQuantityDialog = false;
                                        promptAction.showToast({
                                            message: '已加入购物车 x' + this.selectedQuantity
                                        });
                                    }
                                });
                            }, Button);
                            // Confirm button
                            Button.pop();
                            // Dialog Content
                            Column.pop();
                        });
                    }
                    else {
                        this.ifElseBranchUpdateFunction(1, () => {
                        });
                    }
                }, If);
                If.pop();
                Stack.pop();
            }, { moduleName: "entry", pagePath: "entry/src/main/ets/view/GoodsDetail" });
            NavDestination.hideTitleBar(true);
        }, NavDestination);
        NavDestination.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
}

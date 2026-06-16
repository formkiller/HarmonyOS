import type { GoodsListItemType } from './InitialData';
// 购物车商品类型，包含数量信息
export class CartItemType {
    goods: GoodsListItemType;
    quantity: number;
    constructor(goods: GoodsListItemType, quantity: number = 1) {
        this.goods = goods;
        this.quantity = quantity;
    }
}
export class CartModel {
    // 添加商品到购物车（支持数量）
    static addToCart(item: GoodsListItemType, quantity: number = 1) {
        let cartList = AppStorage.get<CartItemType[]>('cartList') || [];
        // 检查商品是否已在购物车中
        const existingIndex = cartList.findIndex(cartItem => cartItem.goods.id === item.id);
        if (existingIndex >= 0) {
            // 商品已存在，增加数量
            cartList[existingIndex].quantity += quantity;
        }
        else {
            // 新商品，添加到购物车
            cartList.push(new CartItemType(item, quantity));
        }
        //通过AppStorage存放到全局，后面用StorageLink响应式绑定
        AppStorage.setOrCreate('cartList', [...cartList]); // 创建新数组触发更新
    }
    // 更新购物车商品数量
    static updateQuantity(itemId: string, quantity: number) {
        let cartList = AppStorage.get<CartItemType[]>('cartList') || [];
        const index = cartList.findIndex(cartItem => cartItem.goods.id === itemId);
        if (index >= 0) {
            if (quantity <= 0) {
                // 数量为0，移除商品
                cartList.splice(index, 1);
            }
            else {
                cartList[index].quantity = quantity;
            }
            AppStorage.setOrCreate('cartList', [...cartList]);
        }
    }
    // 增加商品数量
    static increaseQuantity(itemId: string) {
        let cartList = AppStorage.get<CartItemType[]>('cartList') || [];
        const index = cartList.findIndex(cartItem => cartItem.goods.id === itemId);
        if (index >= 0) {
            cartList[index].quantity += 1;
            AppStorage.setOrCreate('cartList', [...cartList]);
        }
    }
    // 减少商品数量
    static decreaseQuantity(itemId: string) {
        let cartList = AppStorage.get<CartItemType[]>('cartList') || [];
        const index = cartList.findIndex(cartItem => cartItem.goods.id === itemId);
        if (index >= 0) {
            if (cartList[index].quantity <= 1) {
                // 数量为1时再减就移除
                cartList.splice(index, 1);
            }
            else {
                cartList[index].quantity -= 1;
            }
            AppStorage.setOrCreate('cartList', [...cartList]);
        }
    }
    // 从购物车移除商品
    static removeFromCart(itemId: string) {
        let cartList = AppStorage.get<CartItemType[]>('cartList') || [];
        cartList = cartList.filter(cartItem => cartItem.goods.id !== itemId);
        AppStorage.setOrCreate('cartList', cartList);
    }
    // 获取购物车列表
    static getCartList(): CartItemType[] {
        return AppStorage.get<CartItemType[]>('cartList') || [];
    }
    // 获取购物车商品总数
    static getTotalCount(): number {
        const cartList = AppStorage.get<CartItemType[]>('cartList') || [];
        return cartList.reduce((total, item) => total + item.quantity, 0);
    }
    // 获取购物车总价
    static getTotalPrice(): number {
        const cartList = AppStorage.get<CartItemType[]>('cartList') || [];
        return cartList.reduce((total, item) => total + item.goods.priceVal * item.quantity, 0);
    }
    // 清空购物车
    static clearCart() {
        AppStorage.setOrCreate('cartList', []);
    }
}

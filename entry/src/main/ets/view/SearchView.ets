import { LAYOUT_WIDTH_OR_HEIGHT, NORMAL_FONT_SIZE } from '../common/CommonConstants';
import { ListDataSource, SortType } from '../viewmodel/ListDataSource';

@CustomDialog
struct FilterDialog {
  controller: CustomDialogController;
  // 筛选回调
  confirm: (min: number, max: number, sort: SortType) => void = () => {};
  
  @State minPrice: string = '';
  @State maxPrice: string = '';
  @State selectedSort: SortType = SortType.DEFAULT;

  build() {
    Column() {
      Text('筛选与排序')
        .fontSize(16)
        .fontWeight(FontWeight.Bold)
        .margin({ top: 15, bottom: 15 })
        .width('100%')
        .textAlign(TextAlign.Center)
      
      // 价格区间
      Text('价格区间 (元)')
        .fontSize(14)
        .width('90%')
        .margin({ bottom: 10 })
      
      Row() {
        TextInput({ placeholder: '最低价', text: this.minPrice })
          .type(InputType.Number)
          .width('40%')
          .height(36)
          .backgroundColor('#F5F5F5')
          .onChange((value) => {
            this.minPrice = value;
          })
        
        Text('-')
          .margin({ left: 5, right: 5 })
        
        TextInput({ placeholder: '最高价', text: this.maxPrice })
          .type(InputType.Number)
          .width('40%')
          .height(36)
          .backgroundColor('#F5F5F5')
          .onChange((value) => {
            this.maxPrice = value;
          })
      }
      .width('90%')
      .justifyContent(FlexAlign.Center)
      .margin({ bottom: 20 })

      // 排序方式
      Text('排序方式')
        .fontSize(14)
        .width('90%')
        .margin({ bottom: 10 })
      
      Flex({ wrap: FlexWrap.Wrap, justifyContent: FlexAlign.Start }) {
        this.SortButton('综合', SortType.DEFAULT)
        this.SortButton('销量优先', SortType.SALES)
        this.SortButton('价格低→高', SortType.PRICE_ASC)
        this.SortButton('价格高→低', SortType.PRICE_DESC)
      }
      .width('90%')
      .margin({ bottom: 20 })

      // 底部按钮
      Row() {
        Button('重置')
          .type(ButtonType.Normal)
          .backgroundColor('#F5F5F5')
          .fontColor('#333333')
          .width('40%')
          .height(40)
          .borderRadius(20)
          .onClick(() => {
            this.minPrice = '';
            this.maxPrice = '';
            this.selectedSort = SortType.DEFAULT;
          })
        
        Blank()

        Button('确认')
          .type(ButtonType.Normal)
          .backgroundColor('#FF4500') // 淘宝红
          .fontColor(Color.White)
          .width('40%')
          .height(40)
          .borderRadius(20)
          .onClick(() => {
             // 简单的输入转换
             const min = this.minPrice ? parseFloat(this.minPrice) : 0;
             const max = this.maxPrice ? parseFloat(this.maxPrice) : Number.MAX_VALUE;
             this.confirm(min, max, this.selectedSort);
             this.controller.close();
          })
      }
      .width('90%')
      .margin({ bottom: 15 })

    }
    .backgroundColor(Color.White)
    .borderRadius(16)
    .width('80%')
  }

  @Builder
  SortButton(text: string, type: SortType) {
    Text(text)
      .fontSize(12)
      .fontColor(this.selectedSort === type ? '#FF4500' : '#333333')
      .backgroundColor(this.selectedSort === type ? '#FFF0E6' : '#F5F5F5') // 选中背景淡红
      .border({ width: 1, color: this.selectedSort === type ? '#FF4500' : 'transparent' })
      .padding({ left: 12, right: 12, top: 6, bottom: 6 })
      .borderRadius(14)
      .margin({ right: 10, bottom: 10 })
      .onClick(() => {
        this.selectedSort = type;
      })
  }
}

@Component
export default struct SearchView {
  @Consume goodsListData: ListDataSource;
  @State searchKey: string = '';
  @State searchHistory: string[] = []; // 搜索历史记录
  @State showHistory: boolean = false; // 是否显示历史记录
  
  // 筛选弹窗控制器
  filterDialogController: CustomDialogController = new CustomDialogController({
    builder: FilterDialog({
      confirm: (min: number, max: number, sort: SortType) => {
        this.onFilterConfirm(min, max, sort);
      }
    }),
    alignment: DialogAlignment.Center,
    customStyle: true 
  });

  onFilterConfirm(min: number, max: number, sort: SortType) {
    this.goodsListData.advancedFilter(min, max, sort);
  }

  aboutToAppear() {
    // 从AppStorage读取搜索历史
    const history = AppStorage.get<string[]>('searchHistory');
    if (history) {
      this.searchHistory = history;
    }
  }

  // 保存搜索记录
  saveHistory(keyword: string) {
    if (!keyword || keyword.trim() === '') return;
    
    // 移除重复项
    this.searchHistory = this.searchHistory.filter(item => item !== keyword);
    // 添加到开头
    this.searchHistory.unshift(keyword);
    // 只保留最近5条
    if (this.searchHistory.length > 5) {
      this.searchHistory = this.searchHistory.slice(0, 5);
    }
    // 保存到AppStorage
    AppStorage.setOrCreate('searchHistory', [...this.searchHistory]);
  }

  // 清空历史记录
  clearHistory() {
    this.searchHistory = [];
    AppStorage.setOrCreate('searchHistory', []);
  }

  build() {
    Column() {
      // 搜索框区域
      Row() {
        // 搜索输入框
        Search({ value: this.searchKey, placeholder: 'Search...' })
          .layoutWeight(1) // 占据剩余空间
          .height(36)
          .backgroundColor($r('app.color.search_bg'))
          .placeholderColor($r('app.color.text_secondary'))
          .placeholderFont({ size: NORMAL_FONT_SIZE })
          .textFont({ size: NORMAL_FONT_SIZE })
          .onFocus(() => {
            this.showHistory = true;
          })
          .onChange((value: string) => {
            this.searchKey = value;
            // 简单输入时只做关键词过滤，保持其他高级选项（如果做了状态保留更好，这里简化为只过滤关键词）
            this.goodsListData.filter(value);
          })
          .onSubmit((value: string) => {
            this.saveHistory(value);
            this.goodsListData.filter(value);
            this.showHistory = false;
          })
        
        // 筛选按钮
        Column() {
           // 使用文本或简单图标代替
           Text('筛选')
             .fontSize(12)
             .fontColor('#333333')
        }
        .width(40)
        .justifyContent(FlexAlign.Center)
        .alignItems(HorizontalAlign.Center)
        .margin({ left: 10 })
        .onClick(() => {
           this.filterDialogController.open();
        })
      }
      .width(LAYOUT_WIDTH_OR_HEIGHT)
      .padding({ left: 10, right: 10, top: 10, bottom: 5 })
      .justifyContent(FlexAlign.Center)

      // 搜索历史记录
      if (this.showHistory && this.searchHistory.length > 0) {
        Column() {
          // 标题栏
          Row() {
            Text('搜索历史')
              .fontSize(14)
              .fontColor($r('app.color.text_secondary'))
            Blank()
            Text('清空')
              .fontSize(12)
              .fontColor($r('app.color.text_secondary'))
              .onClick(() => {
                this.clearHistory();
              })
          }
          .width('90%')
          .padding({ top: 5, bottom: 5 })

          // 历史记录标签
          Flex({ wrap: FlexWrap.Wrap }) {
            ForEach(this.searchHistory, (item: string) => {
              Text(item)
                .fontSize(12)
                .fontColor($r('app.color.text_primary'))
                .backgroundColor($r('app.color.search_bg'))
                .padding({ left: 12, right: 12, top: 6, bottom: 6 })
                .borderRadius(15)
                .margin({ right: 8, bottom: 8 })
                .onClick(() => {
                  this.searchKey = item;
                  this.goodsListData.filter(item);
                  this.showHistory = false;
                })
            })
          }
          .width('90%')
        }
        .width(LAYOUT_WIDTH_OR_HEIGHT)
        .alignItems(HorizontalAlign.Center)
        .backgroundColor($r('app.color.card_background'))
        .padding({ bottom: 10 })
      }
    }
    .width(LAYOUT_WIDTH_OR_HEIGHT)
  }
}

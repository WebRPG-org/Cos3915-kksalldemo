//=============================================================================
// TRPG_DiceRoller.js
//=============================================================================
/*:
 * @plugindesc 为RPG Maker MV添加跑团骰子系统，支持技能检定（使用24~40号变量）和事件分支
 * @author DeepSeek-R1
 * 
 * @param Button Position
 * @desc 骰子按钮位置 (left, center, right)
 * @default right
 * 
 * @param Button X Offset
 * @desc 按钮X轴偏移量
 * @type number
 * @default 0
 * 
 * @param Button Y Offset
 * @desc 按钮Y偏移量
 * @type number
 * @default 0
 * 
 * @param Max History
 * @desc 最大历史记录数量
 * @type number
 * @default 10
 * 
 * @param Result Type Variable
 * @desc 存储结果类型(0:大成功,1:成功,2:失败,3:大失败)的变量ID
 * @type variable
 * @default 0
 * 
 * @param Roll Value Variable
 * @desc 存储掷骰值的变量ID
 * @type variable
 * @default 0
 * 
 * @param Target Value Variable
 * @desc 存储目标值的变量ID
 * @type variable
 * @default 0
 * 
 * @param Last Skill Variable
 * @desc 存储最后一次检定的技能变量ID
 * @type variable
 * @default 0
 * 
 * @param Rolled Switch
 * @desc 检定完成时设为ON的开关ID
 * @type switch
 * @default 0
 * 
 * @help
 * ===========================================================================
 * TRPG骰子插件 v3.0
 * ===========================================================================
 * 本插件为RPG Maker MV添加了完整的跑团骰子系统功能：
 * 
 * 主要功能：
 *   - 在地图界面添加骰子按钮
 *   - 使用24~40号（可在js文件中自定义）游戏变量进行技能检定
 *   - 骰子历史记录
 *   - 支持COC风格检定（大成功/大失败）
 *   - 按ESC键关闭结果窗口
 *   - 在事件中引用检定结果
 *   - 根据检定的技能和结果创建分支
 * 
 * 使用方法：
 *   1. 在地图界面点击骰子按钮打开骰子面板
 *   2. 选择要检定的技能变量（24~40号）
 *   3. 结果会显示在面板和游戏消息中
 *   4. 按ESC键关闭结果窗口
 * 
 * 事件中使用：
 *   1. 设置插件参数中的结果存储变量ID
 *   2. 检定后结果会自动存入指定变量
 *   3. 可使用插件指令直接进行检定:
 *        ROLL_SKILL 变量ID
 *   4. 可检测特定技能检定:
 *        CHECK_SKILL_RESULT 技能ID 结果类型(0-3) 开关ID
 * 
 * 结果类型编码:
 *   0: 大成功
 *   1: 成功
 *   2: 失败
 *   3: 大失败
 * 
 * 技能检定规则：
 *   - 结果为1-5: 大成功
 *   - 结果=96-100: 大失败
 *   - 结果>目标值: 失败
 *   - 结果≤目标值: 成功
 * 
 * ===========================================================================
 * 更新日志：
 * v3.0 - 移除空格/Z键触发骰子界面功能，只保留鼠标/触摸屏点击
 * v2.9 - 修复技能和结果类型读取问题，增强存储可靠性
 * v2.8 - 修复事件执行问题，添加调试日志
 * v2.7 - 修复事件无法读取结果的问题，添加检定完成开关
 * ...
 * ===========================================================================
 */

// 确保在核心脚本之后加载
if (!Utils.RPGMAKER_NAME || Utils.RPGMAKER_NAME !== 'MV') {
    throw new Error('This plugin requires RPG Maker MV');
}

(function() {
    // 参数解析
    const parameters = PluginManager.parameters('TRPG_DiceRoller');
    const buttonPosition = parameters['Button Position'] || 'right';
    const buttonXOffset = parseInt(parameters['Button X Offset'] || 0);
    const buttonYOffset = parseInt(parameters['Button Y Offset'] || 0);
    const maxHistory = parseInt(parameters['Max History'] || 10);
    const resultTypeVarId = parseInt(parameters['Result Type Variable'] || 0);
    const rollValueVarId = parseInt(parameters['Roll Value Variable'] || 0);
    const targetValueVarId = parseInt(parameters['Target Value Variable'] || 0);
    const lastSkillVarId = parseInt(parameters['Last Skill Variable'] || 0);
    const rolledSwitchId = parseInt(parameters['Rolled Switch'] || 0);
    
    // 骰子历史记录
    let diceHistory = [];
    
    // 全局存储检定结果
    const $diceRoller = {
        lastResult: null
    };
    
    // ========================================================================
    // 窗口系统全面修复 - 解决所有错误
    // ========================================================================
    
    // 1. 核心窗口初始化保护
    const originalWindowBaseInitialize = Window_Base.prototype.initialize;
    Window_Base.prototype.initialize = function(x, y, width, height) {
        // 确保尺寸有效
        width = width || 0;
        height = height || 0;
        
        originalWindowBaseInitialize.call(this, x, y, width, height);
        
        // 确保内容位图被创建
        if (!this.contents) {
            this.createContents();
        }
    };
    
    // 2. 命令窗口保护
    const originalWindowCommandMaxItems = Window_Command.prototype.maxItems;
    Window_Command.prototype.maxItems = function() {
        if (!this._list || !Array.isArray(this._list)) {
            this.makeCommandList();
        }
        return this._list ? this._list.length : 0;
    };
    
    // 3. 选择窗口保护 - 修复"makeItemList is not a function"错误
    const originalWindowSelectableRefresh = Window_Selectable.prototype.refresh;
    Window_Selectable.prototype.refresh = function() {
        // 添加安全检查，确保makeItemList方法存在
        if (!this._list && typeof this.makeItemList === 'function') {
            this.makeItemList();
        }
        originalWindowSelectableRefresh.call(this);
    };
    
    // 4. 绘图操作保护
    const originalWindowBaseDrawText = Window_Base.prototype.drawText;
    Window_Base.prototype.drawText = function(text, x, y, maxWidth, align) {
        if (!this.contents) {
            this.createContents();
        }
        originalWindowBaseDrawText.call(this, text, x, y, maxWidth, align);
    };
    
    // 5. 选择列表窗口保护
    const originalWindowChoiceListNumVisibleRows = Window_ChoiceList.prototype.numVisibleRows;
    Window_ChoiceList.prototype.numVisibleRows = function() {
        try {
            return originalWindowChoiceListNumVisibleRows.call(this);
        } catch (e) {
            console.error("Window_ChoiceList.numVisibleRows error:", e);
            return 4; // 默认值
        }
    };
    
    // 6. 窗口高度计算保护
    const originalWindowCommandWindowHeight = Window_Command.prototype.windowHeight;
    Window_Command.prototype.windowHeight = function() {
        try {
            return originalWindowCommandWindowHeight.call(this);
        } catch (e) {
            console.error("Window_Command.windowHeight error:", e);
            return this.fittingHeight(4); // 默认4行高度
        }
    };
    
    // 7. 全局错误处理
    const originalSceneManagerOnError = SceneManager.onError;
    SceneManager.onError = function(e) {
        console.error("TRPG Dice Roller - Global Error Handler:");
        console.error(e);
        if (originalSceneManagerOnError) {
            originalSceneManagerOnError.call(this, e);
        } else {
            // 基本错误处理
            Graphics.printError(e.name, e.message);
            AudioManager.stopAll();
        }
    };
    
    // ========================================================================
    // 修复"bitmap of undefined"错误
    // ========================================================================
    
    // 1. 保护核心窗口方法
    const originalWindowChoiceListInitialize = Window_ChoiceList.prototype.initialize;
    Window_ChoiceList.prototype.initialize = function(messageWindow) {
        try {
            originalWindowChoiceListInitialize.call(this, messageWindow);
        } catch (e) {
            console.error("Window_ChoiceList initialize error:", e);
            // 基本初始化确保对象可用
            Window_Selectable.prototype.initialize.call(this, 0, 0, 0, 0);
            this._messageWindow = messageWindow;
            this._background = 0;
            this._choiceIndex = -1;
            this.deactivate();
        }
    };
    
    // 2. 保护位图访问
    const originalWindowBaseGet = Window_Base.prototype.get;
    Window_Base.prototype.get = function() {
        try {
            return originalWindowBaseGet.apply(this, arguments);
        } catch (e) {
            console.error("Window_Base.get error:", e);
            // 确保位图存在
            if (!this.contents) {
                this.createContents();
            }
            return this.contents;
        }
    };
    
    // 3. 确保内容位图在需要时创建
    const originalWindowBaseTextWidth = Window_Base.prototype.textWidth;
    Window_Base.prototype.textWidth = function(text) {
        if (!this.contents) {
            this.createContents();
        }
        return originalWindowBaseTextWidth.call(this, text);
    };
    
    const originalWindowBaseTextWidthEx = Window_Base.prototype.textWidthEx;
    if (originalWindowBaseTextWidthEx) {
        Window_Base.prototype.textWidthEx = function(text) {
            if (!this.contents) {
                this.createContents();
            }
            return originalWindowBaseTextWidthEx.call(this, text);
        };
    }
    
    // ========================================================================
    // 骰子系统核心功能 - 修复技能和结果类型读取问题
    // ========================================================================
    
    // 添加骰子按钮到地图界面
    const _Scene_Map_createDisplayObjects = Scene_Map.prototype.createDisplayObjects;
    Scene_Map.prototype.createDisplayObjects = function() {
        _Scene_Map_createDisplayObjects.call(this);
        this.createDiceButton();
    };
    
    Scene_Map.prototype.createDiceButton = function() {
        this._diceButton = new Sprite_Button('dice');
        this.addChild(this._diceButton);
        
        // 设置按钮位置
        this.positionDiceButton();
    };
    
    Scene_Map.prototype.positionDiceButton = function() {
        const button = this._diceButton;
        const width = Graphics.width;
        
        switch(buttonPosition) {
            case 'left':
                button.x = 20 + buttonXOffset;
                break;
            case 'center':
                button.x = width / 2 - button.width / 2 + buttonXOffset;
                break;
            case 'right':
            default:
                button.x = width - button.width - 20 + buttonXOffset;
                break;
        }
        
        button.y = 20 + buttonYOffset;
    };
    
    // 自定义按钮精灵
    function Sprite_Button(iconName) {
        this.initialize(iconName);
    }
    
    Sprite_Button.prototype = Object.create(Sprite.prototype);
    Sprite_Button.prototype.constructor = Sprite_Button;
    
    Sprite_Button.prototype.initialize = function(iconName) {
        Sprite.prototype.initialize.call(this);
        this._iconName = iconName;
        this.createBitmap();
        this.setupHandlers();
    };
    
    Sprite_Button.prototype.createBitmap = function() {
        const size = 48;
        this.bitmap = new Bitmap(size, size);
        this.bitmap.fillAll('rgba(0,0,0,0.5)');
        this.bitmap.drawCircle(size/2, size/2, size/2 - 2, '#FFD700');
        
        // 绘制骰子图标
        this.bitmap.fontSize = 24;
        this.bitmap.drawText('🎲', 0, 0, size, size, 'center');
        
        this.anchor.x = 0.5;
        this.anchor.y = 0.5;
    };
    
    Sprite_Button.prototype.setupHandlers = function() {
        this.setFrame(0, 0, this.bitmap.width, this.bitmap.height);
        this.opacity = 180;
    };
    
    // 添加点击检测
    Sprite_Button.prototype.processTouch = function() {
        // 现在由Scene_Map统一处理，这里留空
        return false;
    };
    
    Sprite_Button.prototype.isButtonTouched = function() {
        const touchPos = new Point(TouchInput.x, TouchInput.y);
        const localPos = this.worldTransform.applyInverse(touchPos);
        return this.hitTest(localPos.x, localPos.y);
    };
    
    Sprite_Button.prototype.hitTest = function(x, y) {
        const w = this.bitmap.width;
        const h = this.bitmap.height;
        return (x >= -w / 2 && x < w / 2 && y >= -h / 2 && y < h / 2);
    };
    
    // 在场景地图更新中添加点击检测
    const _Scene_Map_update = Scene_Map.prototype.update;
    Scene_Map.prototype.update = function() {
        _Scene_Map_update.call(this);
        
        // 只在按钮被点击时响应 - 移除键盘触发
        if (this._diceButton && this._diceButton.visible && 
            TouchInput.isTriggered() && this._diceButton.isButtonTouched()) {
            SoundManager.playOk();
            SceneManager.push(Scene_DiceRoller);
            TouchInput.clear(); // 防止连续触发
        }
    };
    
    // 骰子场景
    function Scene_DiceRoller() {
        this.initialize.apply(this, arguments);
    }
    
    Scene_DiceRoller.prototype = Object.create(Scene_MenuBase.prototype);
    Scene_DiceRoller.prototype.constructor = Scene_DiceRoller;
    
    Scene_DiceRoller.prototype.initialize = function() {
        Scene_MenuBase.prototype.initialize.call(this);
        this._showingResult = false;
        this._resultStored = false;
    };
    
    Scene_DiceRoller.prototype.create = function() {
        Scene_MenuBase.prototype.create.call(this);
        this.createBackground();
        this.createWindowLayer();
        this.createVariableWindow();
        this.createHistoryWindow();
        this.createResultWindow();
    };
    
    Scene_DiceRoller.prototype.createBackground = function() {
        this._backgroundSprite = new Sprite();
        this._backgroundSprite.bitmap = SceneManager.backgroundBitmap();
        this.addChild(this._backgroundSprite);
    };
    
    Scene_DiceRoller.prototype.createVariableWindow = function() {
        this._variableWindow = new Window_VariableSelector(0, 0, Graphics.boxWidth / 2, Graphics.boxHeight);
        this._variableWindow.setHandler('ok', this.onVariableSelected.bind(this));
        this._variableWindow.setHandler('cancel', this.popScene.bind(this));
        this.addWindow(this._variableWindow);
    };
    
    Scene_DiceRoller.prototype.createHistoryWindow = function() {
        this._historyWindow = new Window_DiceHistory(Graphics.boxWidth / 2, 0, Graphics.boxWidth / 2, Graphics.boxHeight);
        this.addWindow(this._historyWindow);
    };
    
    Scene_DiceRoller.prototype.createResultWindow = function() {
        this._resultWindow = new Window_Base(0, Graphics.boxHeight - 100, Graphics.boxWidth, 100);
        this._resultWindow.visible = false;
        this.addWindow(this._resultWindow);
    };
    
    Scene_DiceRoller.prototype.onVariableSelected = function() {
        const variableId = this._variableWindow.currentVariableId();
        const result = this.rollSkillCheck(variableId);
        
        // 存储结果到全局对象
        $diceRoller.lastResult = result;
        
        // 存储结果到游戏变量
        this.storeRollResult(result);
        
        // 添加到历史记录
        diceHistory.unshift({
            variableId: variableId,
            targetValue: result.targetValue,
            roll: result.roll,
            result: result.checkResult
        });
        
        if (diceHistory.length > maxHistory) {
            diceHistory.pop();
        }
        
        // 更新历史窗口
        this._historyWindow.refresh();
        
        // 显示结果消息
        this.showResultMessage(result);
        
        // 显示结果窗口
        this.showResultWindow(result);
        
        // 标记为显示结果状态
        this._showingResult = true;
        this._variableWindow.deactivate();
    };
    
    // 存储检定结果到游戏变量 - 确保可靠存储
    Scene_DiceRoller.prototype.storeRollResult = function(result) {
        if (!result) {
            console.error("错误：尝试存储空结果！");
            return;
        }
        
        console.log(`[骰子系统] 存储检定结果: 技能[${result.variableId}], 结果[${result.checkResult}]`);
        
        // 结果类型编码
        let resultCode;
        switch(result.checkResult) {
            case '大成功！': 
                resultCode = 0;
                break;
            case '成功': 
                resultCode = 1;
                break;
            case '失败': 
                resultCode = 2;
                break;
            case '大失败！': 
                resultCode = 3;
                break;
            default:
                resultCode = -1;
        }
        
        // 确保变量ID有效后存储
        if (resultTypeVarId > 0 && resultCode !== -1) {
            $gameVariables.setValue(resultTypeVarId, resultCode);
            console.log(`[骰子系统] 结果类型存储到变量[${resultTypeVarId}]: ${resultCode}`);
        }
        
        if (rollValueVarId > 0) {
            $gameVariables.setValue(rollValueVarId, result.roll);
            console.log(`[骰子系统] 掷骰值存储到变量[${rollValueVarId}]: ${result.roll}`);
        }
        
        if (targetValueVarId > 0) {
            $gameVariables.setValue(targetValueVarId, result.targetValue);
            console.log(`[骰子系统] 目标值存储到变量[${targetValueVarId}]: ${result.targetValue}`);
        }
        
        if (lastSkillVarId > 0) {
            $gameVariables.setValue(lastSkillVarId, result.variableId);
            console.log(`[骰子系统] 技能ID存储到变量[${lastSkillVarId}]: ${result.variableId}`);
        }
        
        // 设置检定完成开关
        if (rolledSwitchId > 0) {
            console.log(`[骰子系统] 设置检定完成开关[${rolledSwitchId}]为ON`);
            $gameSwitches.setValue(rolledSwitchId, true);
        }
        
        this._resultStored = true;
    };
    
    Scene_DiceRoller.prototype.update = function() {
        Scene_MenuBase.prototype.update.call(this);
        
        // 在显示结果时处理ESC键关闭
        if (this._showingResult && Input.isTriggered('cancel')) {
            SoundManager.playCancel();
            
            // 确保结果已存储
            if (!this._resultStored && $diceRoller.lastResult) {
                console.warn("[骰子系统] 警告：结果尚未存储！正在存储...");
                this.storeRollResult($diceRoller.lastResult);
            }
            
            this.popScene();
        }
    };
    
    Scene_DiceRoller.prototype.rollSkillCheck = function(variableId) {
        const targetValue = $gameVariables.value(variableId);
        const roll = Math.floor(Math.random() * 100) + 1; // 1d100
        
        // 技能检定结果分析 - 使用新规则：
        // 大成功：1~5 且 <= 目标值
        // 大失败：96~100 且 > 目标值
        // 成功：<= 目标值
        // 失败：> 目标值
        let checkResult = '';
        if ((roll >= 1 && roll <= 5) && roll <= targetValue) {
            checkResult = '大成功！';
        } else if ((roll >= 96 && roll <= 100) && roll > targetValue) {
            checkResult = '大失败！';
        } else if (roll <= targetValue) {
            checkResult = '成功';
        } else {
            checkResult = '失败';
        }
        
        console.log(`[骰子系统] 技能检定: 变量[${variableId}], 目标值[${targetValue}], 掷骰[${roll}], 结果[${checkResult}]`);
        
        return {
            variableId: variableId,
            targetValue: targetValue,
            roll: roll,
            checkResult: checkResult,
            expression: `[v${variableId}]`
        };
    };
    
    Scene_DiceRoller.prototype.showResultMessage = function(result) {
        const varName = $dataSystem.variables[result.variableId] || `变量[${result.variableId}]`;
        const message = `${varName}检定: ${result.roll}/${result.targetValue}\n结果: ${result.checkResult}`;
        $gameMessage.add(message);
    };
    
    Scene_DiceRoller.prototype.showResultWindow = function(result) {
        this._resultWindow.visible = true;
        this._resultWindow.contents.clear();
        
        const varName = $dataSystem.variables[result.variableId] || `变量[${result.variableId}]`;
        
        // 绘制标题
        this._resultWindow.contents.fontSize = 24;
        this._resultWindow.drawText(`${varName}检定结果`, 0, 10, this._resultWindow.contents.width, 'center');
        
        // 绘制掷骰结果
        this._resultWindow.contents.fontSize = 36;
        this._resultWindow.drawText(`${result.roll}/${result.targetValue}`, 0, 40, this._resultWindow.contents.width, 'center');
        
        // 绘制检定结果
        this._resultWindow.contents.fontSize = 28;
        const color = this.getResultColor(result.checkResult);
        this._resultWindow.changeTextColor(color);
        this._resultWindow.drawText(result.checkResult, 0, 70, this._resultWindow.contents.width, 'center');
        this._resultWindow.resetTextColor();
        
        // 绘制关闭提示
        this._resultWindow.contents.fontSize = 16;
        this._resultWindow.drawText('按ESC键关闭', 0, 100, this._resultWindow.contents.width, 'center');
    };
    
    Scene_DiceRoller.prototype.getResultColor = function(result) {
        switch(result) {
            case '大成功！': return '#00FF00'; // 绿色
            case '大失败！': return '#FF0000'; // 红色
            case '成功': return '#00CC00'; // 浅绿
            case '失败': return '#CC0000'; // 浅红
            default: return this.normalColor();
        }
    };
    
    // ========================================================================
    // 变量选择窗口
    // ========================================================================
    
    function Window_VariableSelector() {
        this.initialize.apply(this, arguments);
    }
    
    Window_VariableSelector.prototype = Object.create(Window_Selectable.prototype);
    Window_VariableSelector.prototype.constructor = Window_VariableSelector;
    
    Window_VariableSelector.prototype.initialize = function(x, y, width, height) {
        // 确保尺寸有效
        width = width || Graphics.boxWidth / 2;
        height = height || Graphics.boxHeight;
        
        Window_Selectable.prototype.initialize.call(this, x, y, width, height);
        this.refresh();
        this.activate();
    };
    
    Window_VariableSelector.prototype.maxCols = function() {
        return 1;
    };
    
    Window_VariableSelector.prototype.maxItems = function() {
        return this._variables ? this._variables.length : 0;
    };
    
    Window_VariableSelector.prototype.refresh = function() {
        this.makeVariableList();
        this.createContents();
        this.drawAllItems();
    };
    
    Window_VariableSelector.prototype.makeVariableList = function() {
        this._variables = [];
        
        // 只显示24-40号变量
        for (let i = 24; i <= 40; i++) {
            const varName = $dataSystem.variables[i];
            if (varName && varName.trim() !== '') {
                this._variables.push({
                    id: i,
                    name: varName,
                    value: $gameVariables.value(i)
                });
            }
        }
        
        this._variables.sort((a, b) => a.id - b.id);
    };
    
    Window_VariableSelector.prototype.drawItem = function(index) {
        const rect = this.itemRect(index);
        const variable = this._variables[index];
        this.resetTextColor();
        
        // 绘制变量名称和值
        const nameWidth = this.contents.width * 0.7;
        const valueWidth = this.contents.width * 0.3 - 20;
        
        this.drawText(variable.name, rect.x, rect.y, nameWidth);
        this.drawText(`: ${variable.value}`, rect.x + nameWidth, rect.y, valueWidth, 'right');
    };
    
    Window_VariableSelector.prototype.currentVariableId = function() {
        const index = this.index();
        return this._variables[index].id;
    };
    
    // ========================================================================
    // 骰子历史窗口
    // ========================================================================
    
    function Window_DiceHistory() {
        this.initialize.apply(this, arguments);
    }
    
    Window_DiceHistory.prototype = Object.create(Window_Base.prototype);
    Window_DiceHistory.prototype.constructor = Window_DiceHistory;
    
    Window_DiceHistory.prototype.initialize = function(x, y, width, height) {
        // 确保尺寸有效
        width = width || Graphics.boxWidth / 2;
        height = height || Graphics.boxHeight;
        
        Window_Base.prototype.initialize.call(this, x, y, width, height);
        this.refresh();
    };
    
    Window_DiceHistory.prototype.refresh = function() {
        if (!this.contents) {
            this.createContents();
        }
        this.contents.clear();
        this.drawTitle();
        this.drawHistory();
    };
    
    Window_DiceHistory.prototype.drawTitle = function() {
        this.drawText('骰子历史记录', 0, 0, this.contents.width, 'center');
        
        // 绘制横线
        const y = this.lineHeight() * 1.5;
        const lineHeight = 2;
        const color = this.textColor(0);
        this.contents.fillRect(0, y, this.contents.width, lineHeight, color);
    };
    
    Window_DiceHistory.prototype.drawHistory = function() {
        if (diceHistory.length === 0) {
            this.drawText('无历史记录', 0, this.lineHeight() * 2, this.contents.width, 'center');
            return;
        }
        
        let y = this.lineHeight() * 2;
        for (let i = 0; i < diceHistory.length; i++) {
            const entry = diceHistory[i];
            const varName = $dataSystem.variables[entry.variableId] || `变量[${entry.variableId}]`;
            
            // 绘制检定信息
            this.resetTextColor();
            this.drawText(`${varName}: `, 20, y, this.contents.width - 40);
            
            // 绘制掷骰结果
            this.drawText(`${entry.roll}/${entry.targetValue}`, 150, y, 150);
            
            // 绘制检定结果
            this.changeTextColor(this.resultColor(entry.result));
            this.drawText(entry.result, 300, y, this.contents.width - 320);
            
            y += this.lineHeight();
        }
    };
    
    Window_DiceHistory.prototype.resultColor = function(result) {
        switch(result) {
            case '大成功！':
                return '#00FF00'; // 绿色
            case '大失败！':
                return '#FF0000'; // 红色
            case '成功':
                return '#00CC00'; // 浅绿
            case '失败':
                return '#CC0000'; // 浅红
            default:
                return this.normalColor();
        }
    };
    
    // ========================================================================
    // 插件指令处理
    // ========================================================================
    
    // 存储变量设置
    let customResultVarId = 0;
    let customRollVarId = 0;
    let customTargetVarId = 0;
    
    // 插件指令处理
    const _Game_Interpreter_pluginCommand = Game_Interpreter.prototype.pluginCommand;
    Game_Interpreter.prototype.pluginCommand = function(command, args) {
        _Game_Interpreter_pluginCommand.call(this, command, args);
        
        if (command === 'SET_DICE_VARS') {
            // SET_DICE_VARS 结果类型变量 掷骰值变量 目标值变量
            if (args.length >= 3) {
                customResultVarId = parseInt(args[0]) || 0;
                customRollVarId = parseInt(args[1]) || 0;
                customTargetVarId = parseInt(args[2]) || 0;
                console.log(`[骰子系统] 设置存储变量: 结果[${customResultVarId}], 掷骰[${customRollVarId}], 目标[${customTargetVarId}]`);
            }
        } 
        else if (command === 'ROLL_SKILL') {
            // ROLL_SKILL 变量ID
            if (args.length >= 1) {
                const variableId = parseInt(args[0]);
                if (variableId >= 24 && variableId <= 40) {
                    this.rollSkillInEvent(variableId);
                } else {
                    console.error(`[骰子系统] 错误: 无效的技能变量ID ${variableId}, 必须在24-40之间`);
                }
            }
        }
        else if (command === 'CHECK_SKILL_RESULT') {
            // CHECK_SKILL_RESULT 技能ID 结果类型(0-3) 开关ID
            if (args.length >= 3) {
                const skillId = parseInt(args[0]);
                const resultType = parseInt(args[1]);
                const switchId = parseInt(args[2]);
                this.checkSkillResult(skillId, resultType, switchId);
            }
        }
    };
    
    // 在事件中执行技能检定
    Game_Interpreter.prototype.rollSkillInEvent = function(variableId) {
        // 创建临时场景进行检定
        const scene = new Scene_DiceRoller();
        const result = scene.rollSkillCheck(variableId);
        
        // 存储结果
        $diceRoller.lastResult = result;
        scene.storeRollResult(result);
        
        // 添加到历史记录
        diceHistory.unshift({
            variableId: variableId,
            targetValue: result.targetValue,
            roll: result.roll,
            result: result.checkResult
        });
        
        if (diceHistory.length > maxHistory) {
            diceHistory.pop();
        }
        
        // 显示结果消息
        const varName = $dataSystem.variables[variableId] || `变量[${variableId}]`;
        const message = `${varName}检定: ${result.roll}/${result.targetValue}\n结果: ${result.checkResult}`;
        $gameMessage.add(message);
        
        // 使用自定义存储变量（如果设置了）
        if (customResultVarId > 0 || customRollVarId > 0 || customTargetVarId > 0) {
            // 结果类型编码
            let resultCode;
            switch(result.checkResult) {
                case '大成功！': 
                    resultCode = 0;
                    break;
                case '成功': 
                    resultCode = 1;
                    break;
                case '失败': 
                    resultCode = 2;
                    break;
                case '大失败！': 
                    resultCode = 3;
                    break;
                default:
                    resultCode = -1;
            }
            
            // 存储到变量
            if (customResultVarId > 0) {
                $gameVariables.setValue(customResultVarId, resultCode);
                console.log(`[骰子系统] 自定义结果类型存储到变量[${customResultVarId}]: ${resultCode}`);
            }
            if (customRollVarId > 0) {
                $gameVariables.setValue(customRollVarId, result.roll);
                console.log(`[骰子系统] 自定义掷骰值存储到变量[${customRollVarId}]: ${result.roll}`);
            }
            if (customTargetVarId > 0) {
                $gameVariables.setValue(customTargetVarId, result.targetValue);
                console.log(`[骰子系统] 自定义目标值存储到变量[${customTargetVarId}]: ${result.targetValue}`);
            }
        }
    };
    
    // 检查特定技能检定结果
    Game_Interpreter.prototype.checkSkillResult = function(skillId, resultType, switchId) {
        let match = false;
        
        if ($diceRoller.lastResult) {
            // 检查技能ID是否匹配
            const skillMatch = $diceRoller.lastResult.variableId === skillId;
            
            // 检查结果类型是否匹配
            let lastResultType;
            switch($diceRoller.lastResult.checkResult) {
                case '大成功！': 
                    lastResultType = 0;
                    break;
                case '成功': 
                    lastResultType = 1;
                    break;
                case '失败': 
                    lastResultType = 2;
                    break;
                case '大失败！': 
                    lastResultType = 3;
                    break;
                default:
                    lastResultType = -1;
            }
            
            const resultMatch = lastResultType === resultType;
            
            // 如果都匹配，设置开关为ON
            if (skillMatch && resultMatch) {
                match = true;
            }
            
            console.log(`[骰子系统] 检查技能结果: 技能[${skillId} vs ${$diceRoller.lastResult.variableId}], 
                        结果[${resultType} vs ${lastResultType}], 匹配[${match}]`);
        } else {
            console.warn("[骰子系统] 警告: 尝试检查技能结果但无最后检定记录");
        }
        
        $gameSwitches.setValue(switchId, match);
    };
    
    // ========================================================================
    // 获取最后一次检定结果
    // ========================================================================
    
    // 脚本调用: $gameSystem.getLastDiceResult()
    Game_System.prototype.getLastDiceResult = function() {
        return $diceRoller.lastResult;
    };
})();
/*:
 * @plugindesc 在菜单中显示多个角色的好感度，支持自定义角色头像（优化版）
 * @author YourName
 * 
 * @param Heart Threshold
 * @desc 每颗心所需的好感度值
 * @type number
 * @default 20
 * 
 * @param Max Hearts
 * @desc 显示的最大心数
 * @type number
 * @default 5
 * 
 * @param Heart Icon
 * @desc 实心心的图标索引
 * @type number
 * @default 90
 * 
 * @param Empty Heart Icon
 * @desc 空心心的图标索引
 * @type number
 * @default 91
 * 
 * @param Default Portrait
 * @desc 默认头像文件名（放在img/faces目录）
 * @type string
 * @default Actor1
 * 
 * @param Default Portrait Offset
 * @desc 默认头像水平偏移比例 (0~1)
 * @type number
 * @default 0.1
 * 
 * @param Character Data
 * @desc 角色数据（JSON格式，存档时保留）
 * @type struct<CharacterData>[]
 * @default []
 * 
 * @help
 * 使用说明:
 * 1. 在脚本中配置角色:
 *    AffectionManager.addCharacter({
 *      id: 1,
 *      name: "佐助",
 *      title: "佐助魔人",
 *      description: "逆蝶。",
 *      portrait: "Actor1",
 *      variableId: 1
 *    });
 * 
 * 2. 更换头像方法:
 *    在事件脚本中使用: $gameSystem.setCharacterPortrait(角色ID, "新头像文件名")
 *    例如: $gameSystem.setCharacterPortrait(1, "Hero")
 * 
 * 3. 调整头像偏移:
 *    在角色配置中添加 portraitOffset 属性 (0~1)
 *    例如: portraitOffset: 0.15
 */
(function() {
    // ===============================================
    // 核心参数
    // ===============================================
    var pluginName = 'MultiAffectionMenu';
    var parameters = PluginManager.parameters(pluginName);
    
    var heartThreshold = getNumberParam(parameters, 'Heart Threshold', 20);
    var maxHearts = getNumberParam(parameters, 'Max Hearts', 5);
    var heartIcon = getNumberParam(parameters, 'Heart Icon', 90);
    var emptyHeartIcon = getNumberParam(parameters, 'Empty Heart Icon', 91);
    var defaultPortrait = getStringParam(parameters, 'Default Portrait', 'Actor1');
    var defaultPortraitOffset = getNumberParam(parameters, 'Default Portrait Offset', 0.1);
    
    // 参数获取辅助函数
    function getNumberParam(params, key, defaultValue) {
        var value = params[key];
        return value !== undefined ? Number(value) : defaultValue;
    }
    
    function getStringParam(params, key, defaultValue) {
        var value = params[key];
        return value !== undefined ? String(value) : defaultValue;
    }
    
    // ===============================================
    // 角色管理器 - 修复存档问题
    // ===============================================
    
    // 全局角色管理器
    var AffectionManager = {
        // 添加角色
        addCharacter: function(character) {
            if (!character || typeof character !== 'object') return;
            
            // 确保必要的属性存在
            character.id = character.id || $gameSystem.nextAffectionCharacterId();
            character.name = character.name || "未知角色";
            character.title = character.title || "";
            character.description = character.description || "";
            character.portrait = character.portrait || defaultPortrait;
            character.variableId = character.variableId || 1;
            
            // 添加到游戏系统
            $gameSystem.addAffectionCharacter(character);
        },
        
        // 获取所有角色
        getCharacters: function() {
            return $gameSystem.getAffectionCharacters();
        },
        
        // 获取角色数量
        characterCount: function() {
            return $gameSystem.getAffectionCharacters().length;
        },
        
        // 根据ID获取角色
        getCharacterById: function(id) {
            return $gameSystem.getAffectionCharacter(id);
        }
    };
    
    // 暴露到全局
    window.AffectionManager = AffectionManager;
    
    // ===============================================
    // 游戏系统扩展 - 角色数据存储
    // ===============================================
    
    // 修复1: 确保系统初始化时创建角色存储
    var _Game_System_initialize = Game_System.prototype.initialize;
    Game_System.prototype.initialize = function() {
        _Game_System_initialize.call(this);
        this._characterPortraits = {};
        this._affectionCharacters = {};
        this._nextCharacterId = 1;
    };
    
    // 添加角色到系统
    Game_System.prototype.addAffectionCharacter = function(character) {
        this._affectionCharacters = this._affectionCharacters || {};
        this._affectionCharacters[character.id] = character;
    };
    
    // 获取所有角色
    Game_System.prototype.getAffectionCharacters = function() {
        this._affectionCharacters = this._affectionCharacters || {};
        return Object.values(this._affectionCharacters);
    };
    
    // 获取指定角色
    Game_System.prototype.getAffectionCharacter = function(id) {
        this._affectionCharacters = this._affectionCharacters || {};
        return this._affectionCharacters[id];
    };
    
    // 获取下一个角色ID
    Game_System.prototype.nextAffectionCharacterId = function() {
        this._nextCharacterId = this._nextCharacterId || 1;
        return this._nextCharacterId++;
    };
    
    // 存储自定义头像
    Game_System.prototype.setCharacterPortrait = function(characterId, portrait) {
        this._characterPortraits = this._characterPortraits || {};
        this._characterPortraits[characterId] = portrait;
    };
    
    Game_System.prototype.getCharacterPortrait = function(characterId) {
        if (this._characterPortraits && this._characterPortraits[characterId]) {
            return this._characterPortraits[characterId];
        }
        // 查找原始配置中的头像
        var character = this.getAffectionCharacter(characterId);
        return character ? character.portrait : defaultPortrait;
    };
    
    // 修复2: 确保存档包含所有角色数据
    var _Game_System_onBeforeSave = Game_System.prototype.onBeforeSave;
    Game_System.prototype.onBeforeSave = function() {
        _Game_System_onBeforeSave.call(this);
        this._affectionCharacters = this._affectionCharacters || {};
    };
    
    var _Game_System_onAfterLoad = Game_System.prototype.onAfterLoad;
    Game_System.prototype.onAfterLoad = function() {
        _Game_System_onAfterLoad.call(this);
        this._affectionCharacters = this._affectionCharacters || {};
    };
    
    // ===============================================
    // 场景和窗口
    // ===============================================
    
    // 创建好感度场景
    function Scene_Affection() {
        this.initialize.apply(this, arguments);
    }
    
    Scene_Affection.prototype = Object.create(Scene_MenuBase.prototype);
    Scene_Affection.prototype.constructor = Scene_Affection;
    
    Scene_Affection.prototype.initialize = function() {
        Scene_MenuBase.prototype.initialize.call(this);
    };
    
    Scene_Affection.prototype.create = function() {
        Scene_MenuBase.prototype.create.call(this);
        this.createBackground();
        this.createWindowLayer();
        this.createHeaderWindow();
        
        // 先创建好感度窗口
        this.createAffectionWindow();
        
        // 再创建角色窗口
        this.createCharacterWindow();
        
        this.createFooterWindow();
    };
    
    Scene_Affection.prototype.createBackground = function() {
        this._backgroundSprite = new Sprite();
        this._backgroundSprite.bitmap = SceneManager.backgroundBitmap();
        this.addChild(this._backgroundSprite);
    };
    
    Scene_Affection.prototype.createHeaderWindow = function() {
        var width = Graphics.width - 40;
        this._headerWindow = new Window_Base(20, 20, width, 80);
        this._headerWindow.drawTextEx("角色好感", 0, 5, width, 'center');
        this.addWindow(this._headerWindow);
    };
    
    Scene_Affection.prototype.createFooterWindow = function() {
        var width = Graphics.width - 40;
        var height = 40;
        var y = Graphics.height - height - 20;
        this._footerWindow = new Window_Base(20, y, width, height);
        
        // 绘制提示信息
        var cancelText = "取消";
        var hintText = "按ESC键返回菜单";
        this._footerWindow.drawIcon(91, 10, 5);
        this._footerWindow.drawText(cancelText, 40, 0, 100, 'left');
        this._footerWindow.drawText(hintText, width - 200, 0, 200, 'right');
        
        this.addWindow(this._footerWindow);
    };
    
    Scene_Affection.prototype.createCharacterWindow = function() {
        var wx = 20;
        var wy = 120;
        var ww = 200;
        var wh = Graphics.height - wy - 70; // 底部留出空间
        this._characterWindow = new Window_CharacterList(wx, wy, ww, wh);
        this._characterWindow.setHandler('ok', this.onCharacterOk.bind(this));
        this._characterWindow.setHandler('cancel', this.popScene.bind(this));
        this.addWindow(this._characterWindow);
        this._characterWindow.activate();
        
        // 如果有角色，默认选择第一个
        if (AffectionManager.characterCount() > 0) {
            this._characterWindow.select(0);
            
            // 确保 _affectionWindow 已存在后再设置角色
            if (this._affectionWindow) {
                this._affectionWindow.setCharacter($gameSystem.getAffectionCharacters()[0]);
            }
        }
    };
    
    Scene_Affection.prototype.createAffectionWindow = function() {
        var wx = 240;
        var wy = 120;
        var ww = Graphics.width - wx - 20;
        var wh = Graphics.height - wy - 70; // 底部留出空间
        this._affectionWindow = new Window_Affection(wx, wy, ww, wh);
        this.addWindow(this._affectionWindow);
        
        // 如果有角色，默认选择第一个
        if (AffectionManager.characterCount() > 0 && this._characterWindow) {
            this._affectionWindow.setCharacter($gameSystem.getAffectionCharacters()[0]);
        }
    };
    
    Scene_Affection.prototype.onCharacterOk = function() {
        var character = this._characterWindow.currentData();
        if (character && this._affectionWindow) {
            this._affectionWindow.setCharacter(character);
            this._affectionWindow.refresh();
        }
    };
    
    // 添加全局取消处理
    Scene_Affection.prototype.update = function() {
        Scene_MenuBase.prototype.update.call(this);
        
        // 确保在任何时候按下取消键都能返回
        if (this.isActive() && Input.isTriggered('cancel')) {
            SoundManager.playCancel();
            this.popScene();
        }
    };
    
    // 角色列表窗口
    function Window_CharacterList() {
        this.initialize.apply(this, arguments);
    }
    
    Window_CharacterList.prototype = Object.create(Window_Selectable.prototype);
    Window_CharacterList.prototype.constructor = Window_CharacterList;
    
    Window_CharacterList.prototype.initialize = function(x, y, width, height) {
        Window_Selectable.prototype.initialize.call(this, x, y, width, height);
        this.refresh();
        this.activate();
    };
    
    Window_CharacterList.prototype.maxItems = function() {
        return AffectionManager.characterCount();
    };
    
    Window_CharacterList.prototype.itemHeight = function() {
        return 60;
    };
    
    Window_CharacterList.prototype.refresh = function() {
        this.contents.clear();
        this.drawAllItems();
    };
    
    Window_CharacterList.prototype.drawItem = function(index) {
        var characters = AffectionManager.getCharacters();
        var character = characters[index];
        if (!character) return;
        
        var rect = this.itemRect(index);
        this.contents.clearRect(rect.x, rect.y, rect.width, rect.height);
        
        // 绘制背景
        if (index % 2 === 0) {
            this.contents.fillRect(rect.x, rect.y, rect.width, rect.height, 'rgba(0, 0, 0, 0.2)');
        }
        
        var wx = rect.x + 10;
        var wy = rect.y + 10;
        var width = rect.width - 20;
        var height = rect.height - 20;
        
        // 检查当前项是否为选中项
        var isSelected = index === this.index();
        
        // 绘制角色头像缩略图
        var portrait = $gameSystem.getCharacterPortrait(character.id);
        var bitmap = ImageManager.loadFace(portrait);
        if (bitmap && bitmap.width > 0 && !bitmap.isError()) {
            var size = 40;
            this.contents.blt(bitmap, 0, 0, size, size, wx, wy, size, size);
        }
        
        // 绘制角色名称
        this.changeTextColor(isSelected ? "#ffff00" : "#ffffff");
        this.contents.fontSize = 18;
        this.drawText(character.name, wx + 50, wy, width - 50, 'left');
        this.resetFontSettings();
        
        // 确保正确获取变量值
        var value = $gameVariables.value(character.variableId) || 0;
        this.changeTextColor("#ffcc00");
        this.drawText(value, wx, wy + 25, width - 10, 'right');
        
        this.resetTextColor();
    };
    
    Window_CharacterList.prototype.currentData = function() {
        return AffectionManager.getCharacters()[this.index()];
    };
    
    // 添加取消处理
    Window_CharacterList.prototype.processCancel = function() {
        Window_Selectable.prototype.processCancel.call(this);
        SoundManager.playCancel();
        this.callHandler('cancel');
    };
    
    // 好感度详情窗口
    function Window_Affection() {
        this.initialize.apply(this, arguments);
    }
    
    Window_Affection.prototype = Object.create(Window_Base.prototype);
    Window_Affection.prototype.constructor = Window_Affection;
    
    Window_Affection.prototype.initialize = function(x, y, width, height) {
        Window_Base.prototype.initialize.call(this, x, y, width, height);
        this._character = null;
        this.refresh();
    };
    
    Window_Affection.prototype.setCharacter = function(character) {
        this._character = character;
        this.refresh();
    };
    
    // 绘制边框的辅助方法
    Window_Base.prototype.drawBorder = function() {
        var width = this.contents.width;
        var height = this.contents.height;
        var color = 'rgba(255, 215, 0, 0.5)';
        
        // 绘制四条边来模拟边框
        this.contents.fillRect(0, 0, width, 2, color); // 上边
        this.contents.fillRect(0, height - 2, width, 2, color); // 下边
        this.contents.fillRect(0, 0, 2, height, color); // 左边
        this.contents.fillRect(width - 2, 0, 2, height, color); // 右边
    };
    
    Window_Affection.prototype.refresh = function() {
        this.contents.clear();
        
        if (!this._character) {
            this.drawNoCharacterMessage();
            return;
        }
        
        // 绘制背景
        this.contents.fillRect(0, 0, this.contents.width, this.contents.height, 'rgba(0, 0, 0, 0.4)');
        
        // 绘制边框
        this.drawBorder();
        
        this.drawCharacter();
    };
    
    Window_Affection.prototype.drawNoCharacterMessage = function() {
        var text = "请从左侧选择角色";
        var x = (this.contents.width - this.textWidth(text)) / 2;
        var y = this.contents.height / 2 - this.lineHeight();
        this.drawText(text, x, y);
    };
    
    Window_Affection.prototype.drawCharacter = function() {
        var character = this._character;
        
        // 确保正确获取变量值
        var value = $gameVariables.value(character.variableId) || 0;
        
        // 绘制角色头像
        this.drawCharacterPortrait(character, (this.contents.width - 100) / 2, 30, 100, 100);
        
        // 绘制角色名称
        this.changeTextColor("#ffcc00");
        this.contents.fontSize = 24;
        var nameWidth = this.textWidth(character.name);
        this.drawText(character.name, (this.contents.width - nameWidth) / 2, 140);
        this.resetFontSettings();
        
        // 绘制角色称号
        this.changeTextColor("#66ccff");
        this.contents.fontSize = 18;
        var titleWidth = this.textWidth(character.title);
        this.drawText(character.title, (this.contents.width - titleWidth) / 2, 170);
        this.resetFontSettings();
        
        // 绘制角色描述
        this.changeTextColor("#ffffff");
        var descY = 200;
        this.contents.fontSize = 16;
        this.drawTextEx(character.description, 20, descY, this.contents.width - 40);
        this.resetFontSettings();
        
        // 绘制分隔线
        var lineY = descY + 70;
        this.contents.fillRect(20, lineY, this.contents.width - 40, 2, 'rgba(255, 215, 0, 0.3)');
        
        // 绘制好感度标题
        this.changeTextColor("#ffcc00");
        this.contents.fontSize = 20;
        var affectionText = "好感度";
        this.drawText(affectionText, (this.contents.width - this.textWidth(affectionText)) / 2, lineY + 15);
        this.resetFontSettings();
        
// 绘制红心
var fullHearts = Math.floor(value / heartThreshold);
var filled = Math.min(fullHearts, maxHearts);  // 新增：限制不超过最大心数
var empty = Math.max(0, maxHearts - filled);   // 新增：确保非负数
var heartWidth = ImageManager.iconWidth + 4;
var totalWidth = heartWidth * maxHearts;
var startX = (this.contents.width - totalWidth) / 2;
var startY = lineY + 45;

// 确保图标可用
if (ImageManager.iconWidth > 0) {
    for (var i = 0; i < maxHearts; i++) {
        var iconIndex = (i < filled) ? heartIcon : emptyHeartIcon;  // 使用filled
        this.drawIcon(iconIndex, startX + i * heartWidth, startY);
    }
} else {
    // 图标系统未初始化时显示文本
    var heartText = "♥".repeat(filled) + "♡".repeat(empty);  // 使用filled和empty
    var heartTextWidth = this.textWidth(heartText);
    this.drawText(heartText, (this.contents.width - heartTextWidth) / 2, startY);
}
        
        // 绘制好感度数值
        this.changeTextColor("#ffffff");
        var valueText = value + "/" + (maxHearts * heartThreshold);
        this.drawText(valueText, 0, startY + 40, this.contents.width, 'center');
        
        // 绘制关系状态
        var status = this.getRelationshipStatus(value);
        var statusText = "关系状态: " + status;
        this.changeTextColor(this.getStatusColor(status));
        this.contents.fontSize = 18;
        this.drawText(statusText, 0, startY + 70, this.contents.width, 'center');
        this.resetFontSettings();
        
        this.resetTextColor();
    };
    
    Window_Affection.prototype.getRelationshipStatus = function(value) {
        if (value < 10) return "陌生人";
        if (value < 30) return "熟人";
        if (value < 50) return "朋友";
        if (value < 70) return "好朋友";
        if (value < 90) return "亲密朋友";
        return "挚友...";
    };
    
    Window_Affection.prototype.getStatusColor = function(status) {
        switch(status) {
            case "陌生人": return "#aaaaaa";
            case "熟人": return "#66cc66";
            case "朋友": return "#66ccff";
            case "好朋友": return "#cc66ff";
            case "亲密朋友": return "#ff66cc";
            case "挚友...": return "#ffcc00";
            default: return "#ffffff";
        }
    };
    
    Window_Affection.prototype.drawCharacterPortrait = function(character, x, y, width, height) {
        if (!character) return;
        
        var portraitName = $gameSystem.getCharacterPortrait(character.id);
        if (!portraitName) {
            portraitName = defaultPortrait;
        }
        
        // 加载并绘制头像
        var bitmap = ImageManager.loadFace(portraitName);
        if (bitmap && bitmap.width > 0 && !bitmap.isError()) {
            // 计算偏移：如果角色有单独的偏移设置则用角色的，否则用全局默认
            var offset = character.portraitOffset !== undefined ? character.portraitOffset : defaultPortraitOffset;
            
            // 关键修改：计算源矩形的起始位置（向右偏移一定比例）
            var sx = Math.floor(bitmap.width * offset);
            var sy = 0;
            var sw = Math.min(bitmap.width - sx, width);
            var sh = Math.min(bitmap.height, height);
            
            var dx = x + (width - sw) / 2;
            var dy = y + (height - sh) / 2;
            
            // 绘制圆形头像背景
            this.drawRoundRect(dx, dy, sw, sh, 50, 'rgba(0, 0, 0, 0.5)');
            this.contents.blt(bitmap, sx, sy, sw, sh, dx, dy, sw, sh);
        } else {
            // 头像加载失败时显示占位符
            this.contents.fillRect(x, y, width, height, 'rgba(0, 0, 0, 0.5)');
            this.contents.fontSize = 14;
            this.changeTextColor("#ffffff");
            this.drawText(portraitName, x, y, width, height, 'center');
            this.resetFontSettings();
            this.resetTextColor();
        }
    };
    
    // 绘制圆角矩形
    Window_Affection.prototype.drawRoundRect = function(x, y, width, height, radius, color) {
        var context = this.contents.context;
        context.save();
        context.beginPath();
        context.moveTo(x + radius, y);
        context.lineTo(x + width - radius, y);
        context.quadraticCurveTo(x + width, y, x + width, y + radius);
        context.lineTo(x + width, y + height - radius);
        context.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
        context.lineTo(x + radius, y + height);
        context.quadraticCurveTo(x, y + height, x, y + height - radius);
        context.lineTo(x, y + radius);
        context.quadraticCurveTo(x, y, x + radius, y);
        context.closePath();
        
        context.fillStyle = color;
        context.fill();
        context.restore();
    };
    
    // ===============================================
    // 菜单集成
    // ===============================================
    
    // 添加到菜单
    var _Scene_Menu_createCommandWindow = Scene_Menu.prototype.createCommandWindow;
    Scene_Menu.prototype.createCommandWindow = function() {
        _Scene_Menu_createCommandWindow.call(this);
        this._commandWindow.setHandler('affection', this.commandAffection.bind(this));
    };
    
    Scene_Menu.prototype.commandAffection = function() {
        SceneManager.push(Scene_Affection);
    };
    
    // 添加好感度菜单选项
    var _Window_MenuCommand_addOriginalCommands = Window_MenuCommand.prototype.addOriginalCommands;
    Window_MenuCommand.prototype.addOriginalCommands = function() {
        _Window_MenuCommand_addOriginalCommands.call(this);
        this.addCommand('好感度', 'affection', $gameSystem.getAffectionCharacters().length > 0);
    };
    
    // ===============================================
    // 确保图标系统已初始化
    // ===============================================
    
    // 修复图标未加载的问题
    var _Scene_Boot_start = Scene_Boot.prototype.start;
    Scene_Boot.prototype.start = function() {
        _Scene_Boot_start.call(this);
        ImageManager.loadSystem('IconSet');
    };
    
    // ===============================================
    // 初始化角色数据 - 确保新游戏时有角色数据
    // ===============================================
    
    // 在游戏开始时初始化角色数据
    var _DataManager_setupNewGame = DataManager.setupNewGame;
    DataManager.setupNewGame = function() {
        _DataManager_setupNewGame.call(this);
        
        // 添加默认角色（如果脚本中有添加角色的代码）
        // 注意：在实际游戏中，您应该在事件脚本中调用AffectionManager.addCharacter()
        // 这里只是示例
        /*
        AffectionManager.addCharacter({
            id: 1,
            name: "佐助",
            title: "佐助魔人",
            description: "逆蝶。",
            portrait: "Actor1",
            variableId: 1
        });
        */
    };
})();
//=============================================================================
// PuzzleGame.js - 拼图游戏插件 - 可自定义的背景图片和透明度
//=============================================================================

/*:
 * @plugindesc 拼图游戏插件 - 可自定义的背景图片和透明度
 * @author Chen大X
 *
 * @help
 * =============================================================================
 * 将背景图片和拼图放入img/pictures文件夹
 * 在插件参数中配置图片名称和透明度
 * 如果不需要图片背景，将Background Image参数留空即可
 * 完成拼图后会自动开启设置好的开关ID
 * 
 * =============================================================================
 * 使用插件指令:
 *   PuzzleGame start [列数] [行数] [图片名称] [完成开关ID] - 启动拼图游戏
 *   例如: PuzzleGame start 3 3 Image 1
 * 
 * 
 * 背景更换插件指令：
 *   PuzzleGame changebg 003 - 更换为003.png背景，使用默认透明度
 *   PuzzleGame changebg 004 200 - 更换为004.png背景，透明度设为200
 *
 *注意事项：
图片需要放在img/pictures文件夹中
只需提供文件名，不需要扩展名（如"003"而不是"003.png"）
透明度范围是0-255，0为完全透明，255为完全不透明
 *=============================================================================
 * 
 * 拼图完成时的提示
 * 拼图块可以旋转和拖动
 * 可自定义的背景图片和透明度
 
 *  ==============================================================================
可商用，无需署名，可自行修改

==============================================================================
作者B站地址：https://space.bilibili.com/693803551?spm_id_from=333.1007.0.0

==============================================================================
 * 
 *

 
 * 
 * @param Default Columns
 * @desc 默认水平分割数
 * @default 3
 * 
 * @param Default Rows
 * @desc 默认垂直分割数
 * @default 3
 * 
 * @param Background Color
 * @desc 背景颜色(RGB)，当没有背景图片时使用
 * @default 50,50,80
 * 
 * @param Background Image
 * @desc 背景图片名称(放在img/pictures文件夹，如002.png)
 * @default 002
 * 
 * @param Background Opacity
 * @desc 背景透明度(0-255)
 * @default 160
 */

(function() {
    'use strict';
    
    var parameters = PluginManager.parameters('PuzzleGame');
    var defaultColumns = Number(parameters['Default Columns'] || 3);
    var defaultRows = Number(parameters['Default Rows'] || 3);
    var bgColor = (parameters['Background Color'] || '50,50,80').split(',').map(Number);
    var bgImage = parameters['Background Image'] || '002';
    var bgOpacity = Number(parameters['Background Opacity'] || 160);

    var PuzzleGameManager = {
        active: false,
        completeSwitchId: 0,
        currentBgImage: bgImage,
        currentBgOpacity: bgOpacity,
        
        start: function(cols, rows, imageName, switchId) {
            this.columns = cols || defaultColumns;
            this.rows = rows || defaultRows;
            this.imageName = imageName || '001';
            this.completeSwitchId = switchId || 0;
            SceneManager.push(Scene_PuzzleGame);
        },
        
        changeBackground: function(imageName, opacity) {
            this.currentBgImage = imageName || this.currentBgImage;
            this.currentBgOpacity = opacity !== undefined ? opacity : this.currentBgOpacity;
            
            if (PuzzleGameManager.active && SceneManager._scene instanceof Scene_PuzzleGame) {
                SceneManager._scene.updateBackground(this.currentBgImage, this.currentBgOpacity);
            }
        }
    };

    var _Game_Interpreter_pluginCommand = Game_Interpreter.prototype.pluginCommand;
    Game_Interpreter.prototype.pluginCommand = function(command, args) {
        _Game_Interpreter_pluginCommand.call(this, command, args);
        if (command.toLowerCase() === 'puzzlegame') {
            if (args[0].toLowerCase() === 'start') {
                var cols = args[1] ? parseInt(args[1]) : defaultColumns;
                var rows = args[2] ? parseInt(args[2]) : defaultRows;
                var image = args[3] || '001';
                var switchId = args[4] ? parseInt(args[4]) : 0;
                PuzzleGameManager.start(cols, rows, image, switchId);
            } else if (args[0].toLowerCase() === 'changebg') {
                var imageName = args[1] || PuzzleGameManager.currentBgImage;
                var opacity = args[2] !== undefined ? parseInt(args[2]) : PuzzleGameManager.currentBgOpacity;
                PuzzleGameManager.changeBackground(imageName, opacity);
            }
        }
    };

    function Scene_PuzzleGame() {
        this.initialize.apply(this, arguments);
    }

    Scene_PuzzleGame.prototype = Object.create(Scene_Base.prototype);
    Scene_PuzzleGame.prototype.constructor = Scene_PuzzleGame;

    Scene_PuzzleGame.prototype.handleMouseWheel = function(event) {
        if (this._selectedPiece) {
            event.preventDefault();
            var direction = event.deltaY > 0 ? 1 : -1;
            this._selectedPiece.rotation = (this._selectedPiece.rotation + direction * 90 + 360) % 360;
            this.updatePiecePosition(this._selectedPiece);
        }
    };

    Scene_PuzzleGame.prototype.initialize = function() {
        Scene_Base.prototype.initialize.call(this);
        this._loaded = false;
        this._wheelHandler = this.handleMouseWheel.bind(this);
        PuzzleGameManager.active = true;
    };

    Scene_PuzzleGame.prototype.create = function() {
        Scene_Base.prototype.create.call(this);
        this.createBackground();
        this.createHelpText();
        this.createTargetMarkers();
        this.loadGameData();
        document.addEventListener('wheel', this._wheelHandler, { passive: false });
    };

    Scene_PuzzleGame.prototype.terminate = function() {
        Scene_Base.prototype.terminate.call(this);
        document.removeEventListener('wheel', this._wheelHandler);
        PuzzleGameManager.active = false;
        if (this._completed && PuzzleGameManager.completeSwitchId > 0) {
            $gameSwitches.setValue(PuzzleGameManager.completeSwitchId, true);
        }
    };

    Scene_PuzzleGame.prototype.createBackground = function() {
        this._colorBackground = new Sprite();
        var colorBitmap = new Bitmap(Graphics.width, Graphics.height);
        colorBitmap.fillAll(`rgba(${bgColor[0]},${bgColor[1]},${bgColor[2]},0.8)`);
        this._colorBackground.bitmap = colorBitmap;
        this.addChild(this._colorBackground);
        
        this._imageBackground = new Sprite();
        this.updateBackground(PuzzleGameManager.currentBgImage, PuzzleGameManager.currentBgOpacity);
        this.addChild(this._imageBackground);
    };

    Scene_PuzzleGame.prototype.updateBackground = function(imageName, opacity) {
        if (this._imageBackground.bitmap) {
            this.removeChild(this._imageBackground);
            this._imageBackground = new Sprite();
            this.addChild(this._imageBackground);
        }
        
        var bitmap = ImageManager.loadPicture(imageName);
        bitmap.addLoadListener(function() {
            this._imageBackground.bitmap = bitmap;
            this._imageBackground.opacity = opacity;
            var scale = Math.min(
                Graphics.width / bitmap.width,
                Graphics.height / bitmap.height
            );
            this._imageBackground.scale.x = scale;
            this._imageBackground.scale.y = scale;
            this._imageBackground.x = (Graphics.width - bitmap.width * scale) / 2;
            this._imageBackground.y = (Graphics.height - bitmap.height * scale) / 2;
        }.bind(this));
    };

    Scene_PuzzleGame.prototype.createHelpText = function() {
        this._helpText = new Sprite(new Bitmap(Graphics.width, 60));
        this._helpText.bitmap.fontSize = 20;
        this._helpText.bitmap.drawText(" ", 0, 0, Graphics.width, 30, 'center');
        this._helpText.bitmap.drawText("点号(.)表示目标位置，左键拖动拼图块，滚轮旋转90度，ESC退出", 0, 30, Graphics.width, 30, 'center');
        this._helpText.y = Graphics.height - 60;
        this.addChild(this._helpText);
    };

    Scene_PuzzleGame.prototype.createTargetMarkers = function() {
        this._targetMarkers = new Sprite();
        this.addChild(this._targetMarkers);
        this._targetSlots = [];
    };

    Scene_PuzzleGame.prototype.loadGameData = function() {
        this._bitmap = ImageManager.loadPicture(PuzzleGameManager.imageName);
        this._bitmap.addLoadListener(this.onImageLoaded.bind(this));
    };

    Scene_PuzzleGame.prototype.onImageLoaded = function() {
        var targetWidth = this._bitmap.width;
        var targetHeight = this._bitmap.height;
        
        // 调整目标区域大小，使其占据80%画面
        this._targetScale = Math.min(
            Graphics.width * 0.8 / targetWidth,
            Graphics.height * 0.8 / targetHeight
        );
        
        this._scale = this._targetScale * 0.9;
        this.prepareGame();
        this._loaded = true;
    };

    Scene_PuzzleGame.prototype.prepareGame = function() {
        var bitmap = this._bitmap;
        var cols = PuzzleGameManager.columns;
        var rows = PuzzleGameManager.rows;
        var originalPieceWidth = Math.floor(bitmap.width / cols);
        var originalPieceHeight = Math.floor(bitmap.height / rows);
        
        var targetPieceWidth = originalPieceWidth * this._targetScale;
        var targetPieceHeight = originalPieceHeight * this._targetScale;
        
        var targetAreaWidth = cols * targetPieceWidth;
        var targetAreaHeight = rows * targetPieceHeight;
        
        // 目标区域居中，占据80%画面
        var targetStartX = (Graphics.width - targetAreaWidth) / 2;
        var targetStartY = (Graphics.height - targetAreaHeight) / 2;
        
        var pieceWidth = originalPieceWidth * this._scale;
        var pieceHeight = originalPieceHeight * this._scale;
        
        // 拼图块初始位置随机分布在包括目标区域在内的整个画面
        var margin = 30; // 四周最小留白
        
        this._pieces = [];
        this._pieceSprites = [];
        this._selectedPiece = null;
        this._targetSlots = [];
        
        // 创建目标位置标记
        for (var y = 0; y < rows; y++) {
            for (var x = 0; x < cols; x++) {
                var targetX = targetStartX + x * targetPieceWidth + targetPieceWidth/2;
                var targetY = targetStartY + y * targetPieceHeight + targetPieceHeight/2;
                
                var marker = new Sprite(new Bitmap(30, 30));
                marker.bitmap.fontSize = 24;
                marker.bitmap.drawText(".", 0, 0, 30, 30, 'center');
                marker.x = targetX - 15;
                marker.y = targetY - 15;
                marker.anchor.x = 0.5;
                marker.anchor.y = 0.5;
                this._targetMarkers.addChild(marker);
                
                this._targetSlots.push({
                    x: x, y: y,
                    posX: targetX, posY: targetY,
                    occupied: false,
                    correctPiece: null,
                    marker: marker
                });
            }
        }
        
        var rotations = [0, 90, 180, 270];
        var piecesOrder = [];
        
        for (var y = 0; y < rows; y++) {
            for (var x = 0; x < cols; x++) {
                piecesOrder.push({x: x, y: y});
            }
        }
        
        piecesOrder = piecesOrder.sort(function() { return 0.5 - Math.random(); });
        
        // 随机分布拼图块在整个画面范围内
        for (var i = 0; i < piecesOrder.length; i++) {
            var pos = piecesOrder[i];
            var x = pos.x;
            var y = pos.y;
            
            var sx = x * originalPieceWidth;
            var sy = y * originalPieceHeight;
            var pieceBitmap = new Bitmap(originalPieceWidth, originalPieceHeight);
            pieceBitmap.blt(bitmap, sx, sy, originalPieceWidth, originalPieceHeight, 0, 0);
            
            var rotation = rotations[Math.floor(Math.random() * rotations.length)];
            var targetSlot = this._targetSlots.find(function(slot) {
                return slot.x === x && slot.y === y;
            });
            targetSlot.correctPiece = {x: x, y: y};
            
            // 随机分布在包括目标区域在内的整个画面
            var randX = margin + Math.random() * (Graphics.width - margin * 2);
            var randY = margin + Math.random() * (Graphics.height - margin * 2);
            
            // 确保不会直接出现在目标位置
            while (Math.abs(randX - targetSlot.posX) < targetPieceWidth && 
                   Math.abs(randY - targetSlot.posY) < targetPieceHeight) {
                randX = margin + Math.random() * (Graphics.width - margin * 2);
                randY = margin + Math.random() * (Graphics.height - margin * 2);
            }
            
            var piece = {
                bitmap: pieceBitmap,
                x: randX,
                y: randY,
                width: originalPieceWidth,
                height: originalPieceHeight,
                rotation: rotation,
                targetX: targetSlot.posX,
                targetY: targetSlot.posY,
                targetSlot: targetSlot,
                correctX: x,
                correctY: y,
                inPlace: false,
                dragging: false,
                offsetX: 0,
                offsetY: 0,
                scale: this._scale,
                targetScale: this._targetScale,
                originalX: randX,
                originalY: randY
            };
            
            var sprite = new Sprite(pieceBitmap);
            sprite.scale.x = piece.scale;
            sprite.scale.y = piece.scale;
            sprite.x = piece.x;
            sprite.y = piece.y;
            sprite.rotation = piece.rotation;
            sprite.anchor.x = 0.5;
            sprite.anchor.y = 0.5;
            sprite.piece = piece;
            
            this._pieces.push(piece);
            this._pieceSprites.push(sprite);
            this.addChild(sprite);
        }
    };

    Scene_PuzzleGame.prototype.updatePiecePosition = function(piece) {
        var sprite = this._pieceSprites.find(function(s) { return s.piece === piece; });
        if (sprite) {
            sprite.x = piece.x;
            sprite.y = piece.y;
            sprite.rotation = piece.rotation;
            sprite.scale.x = piece.inPlace ? piece.targetScale : piece.scale;
            sprite.scale.y = piece.inPlace ? piece.targetScale : piece.scale;
            
            if (piece.targetSlot) {
                piece.targetSlot.marker.visible = !piece.inPlace;
            }
        }
    };

    Scene_PuzzleGame.prototype.update = function() {
        Scene_Base.prototype.update.call(this);
        if (!this._loaded) return;
        this.updateInput();
        this.updatePieces();
        this.checkCompletion();
    };

    Scene_PuzzleGame.prototype.updateInput = function() {
        if (Input.isTriggered('escape') || Input.isTriggered('cancel')) {
            this.returnToScene();
            return;
        }
        
        if (TouchInput.isTriggered()) {
            var x = TouchInput.x;
            var y = TouchInput.y;
            this.selectPiece(x, y);
        }
        
        if (this._selectedPiece) {
            if (TouchInput.isPressed()) {
                this._selectedPiece.dragging = true;
                this._selectedPiece.x = TouchInput.x - this._selectedPiece.offsetX;
                this._selectedPiece.y = TouchInput.y - this._selectedPiece.offsetY;
                this.updatePiecePosition(this._selectedPiece);
            } else if (TouchInput.isReleased()) {
                this._selectedPiece.dragging = false;
                this.checkSnapToTarget(this._selectedPiece);
            }
        }
    };

    Scene_PuzzleGame.prototype.selectPiece = function(x, y) {
        for (var i = this._pieceSprites.length - 1; i >= 0; i--) {
            var sprite = this._pieceSprites[i];
            if (this.isPointInSprite(x, y, sprite)) {
                this._selectedPiece = sprite.piece;
                this._selectedPiece.offsetX = x - sprite.x;
                this._selectedPiece.offsetY = y - sprite.y;
                
                if (this._selectedPiece.inPlace && this._selectedPiece.targetSlot) {
                    this._selectedPiece.targetSlot.occupied = false;
                    this._selectedPiece.inPlace = false;
                    this._selectedPiece.targetSlot.marker.visible = true;
                    this._selectedPiece.targetSlot = null;
                }
                
                this.setChildIndex(sprite, this.children.length - 1);
                break;
            }
        }
    };

    Scene_PuzzleGame.prototype.isPointInSprite = function(x, y, sprite) {
        var dx = x - sprite.x;
        var dy = y - sprite.y;
        var distance = Math.sqrt(dx*dx + dy*dy);
        var radius = Math.max(
            sprite.width * sprite.scale.x, 
            sprite.height * sprite.scale.y
        ) / 2;
        return distance < radius;
    };

    Scene_PuzzleGame.prototype.checkSnapToTarget = function(piece) {
        var closestSlot = null;
        var minDist = Infinity;
        var threshold = 30;
        
        if (piece.targetSlot && piece.inPlace) {
            piece.targetSlot.occupied = false;
            piece.targetSlot.marker.visible = true;
        }
        
        for (var i = 0; i < this._targetSlots.length; i++) {
            var slot = this._targetSlots[i];
            if (!slot.occupied) {
                var dx = piece.x - slot.posX;
                var dy = piece.y - slot.posY;
                var dist = Math.sqrt(dx*dx + dy*dy);
                
                if (dist < minDist && dist < threshold) {
                    minDist = dist;
                    closestSlot = slot;
                }
            }
        }
        
        if (closestSlot) {
            var isCorrectPosition = (
                piece.correctX === closestSlot.x && 
                piece.correctY === closestSlot.y && 
                piece.rotation % 360 === 0
            );
            
            piece.x = closestSlot.posX;
            piece.y = closestSlot.posY;
            piece.inPlace = true;
            piece.targetSlot = closestSlot;
            closestSlot.occupied = true;
            closestSlot.marker.visible = false;
            this.updatePiecePosition(piece);
            
            if (isCorrectPosition) {
                piece.locked = true;
            }
        } else {
            piece.targetSlot = null;
        }
    };

    Scene_PuzzleGame.prototype.updatePieces = function() {
        for (var i = 0; i < this._pieceSprites.length; i++) {
            var sprite = this._pieceSprites[i];
            var piece = sprite.piece;
            
            if (piece === this._selectedPiece && piece.dragging) {
                piece.x = TouchInput.x - piece.offsetX;
                piece.y = TouchInput.y - piece.offsetY;
                this.updatePiecePosition(piece);
            }
            
            sprite.setBlendColor([0, 0, 0, 0]);
        }
    };

    Scene_PuzzleGame.prototype.checkCompletion = function() {
        if (this._completed) return;
        
        for (var i = 0; i < this._pieces.length; i++) {
            var piece = this._pieces[i];
            if (!piece.inPlace || !piece.locked) return;
        }
        
        this._completed = true;
        this.showCompletion();
    };

    Scene_PuzzleGame.prototype.showCompletion = function() {
        var text = new Sprite(new Bitmap(400, 120));
        text.bitmap.fontSize = 48;
        text.bitmap.drawText("拼图完成！", 0, 30, 400, 48, 'center');
        text.x = Graphics.width/2 - 200;
        text.y = Graphics.height/2 - 60;
        this.addChild(text);
        
        setTimeout(function() {
            this.returnToScene();
        }.bind(this), 1000);
    };

    Scene_PuzzleGame.prototype.returnToScene = function() {
        SceneManager.pop();
    };
})();
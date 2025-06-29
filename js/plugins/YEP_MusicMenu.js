//=============================================================================
// Yanfly Engine Plugins - Music Menu
// YEP_MusicMenu.js
//=============================================================================

var Imported = Imported || {};
Imported.YEP_MusicMenu = true;

var Yanfly = Yanfly || {};
Yanfly.MusicMenu = Yanfly.MusicMenu || {};
Yanfly.MusicMenu.version = 1.01;

//=============================================================================
 /*:
 * @plugindesc 【YEP❀实用类】音乐歌曲播放系统|YEP_MusicMenu.js
 * @author Yanfly Engine Plugins + Chickie Collaboration
 *
 * @param ---General---
 * @default
 *
 * @param Music Icon
 * @text 音乐图标
 * @parent ---General---
 * @desc 此图标将显示在每个歌曲条目旁边！
 * @default 80
 *
 * @param Hidden Name
 * @text 隐藏名称
 * @parent ---General---
 * @desc 这将是歌曲列表中歌曲的名称（如果不是）
 * 在音乐菜单中解锁。
 * @default ? ? ? ? ?
 *
 * @param Hidden Help
 * @text 隐藏帮助
 * @parent ---General---
 * @desc 此文本将显示在帮助窗口中的顶部
 * 歌曲尚未解锁时的页面。
 * @default 这首歌还没有解锁!
 *
 * @param ---Song List---
 * @default
 *
 * @param Song 1 Data
 * @text 歌曲 1 数据
 * @parent ---Song List---
 * @desc 此条目的歌曲数据。格式：
 * filename; display name; volume; pitch; pan; description
 * @default Theme1; Title Theme; 90; 100; 0; 这是游戏标题音乐!
 *
 * @param Song 2 Data
 * @text 歌曲 2 数据
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default 
 *
 * @param Song 3 Data
 * @text 歌曲 3 数据
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default 
 *
 * @param Song 4 Data
 * @text 歌曲 4 数据
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default 
 *
 * @param Song 5 Data
 * @text 歌曲 5 数据
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default 
 *
 * @param Song 6 Data
 * @text 歌曲 6 数据
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default 
 *
 * @param Song 7 Data
 * @text 歌曲 7 数据
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default 
 *
 * @param Song 8 Data
 * @text 歌曲 8 数据
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default 
 *
 * @param Song 9 Data
 * @text 歌曲 9 数据
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 10 Data
 * @text 歌曲 10 数据
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 11 Data
 * @text 歌曲 11 数据
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 12 Data
 * @text 歌曲 12 数据
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 13 Data
 * @text 歌曲 13 数据
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 14 Data
 * @text 歌曲 14 数据
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 15 Data
 * @text 歌曲 15 数据
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 16 Data
 * @text 歌曲 16 数据
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 17 Data
 * @text 歌曲 17 数据
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 18 Data
 * @text 歌曲 18 数据
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 19 Data
 * @text 歌曲 19 数据
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 20 Data
 * @text 歌曲 20 数据
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 21 Data
 * @text 歌曲 21 数据
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 22 Data
 * @text 歌曲 22 数据
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 23 Data
 * @text 歌曲 23 数据
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 24 Data
 * @text 歌曲 24 数据
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 25 Data
 * @text 歌曲 25 数据
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 26 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 27 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 28 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 29 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 30 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 31 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 32 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 33 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 34 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 35 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 36 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 37 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 38 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 39 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 40 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 41 Data
 * @text 歌曲 41 数据
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 42 Data
 * @text 歌曲 42 数据
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 43 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 44 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 45 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 46 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 47 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 48 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 49 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 50 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 51 Data
 * @text 歌曲 51 数据
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 52 Data
 * @text 歌曲 52 数据
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 53 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 54 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 55 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 56 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 57 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 58 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 59 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 60 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 61 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 62 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 63 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 64 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 65 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 66 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 67 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 68 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 69 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 70 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 71 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 72 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 73 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 74 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 75 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 76 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 77 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 78 Data
 * @text 歌曲 78 数据
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 79 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 80 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 81 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 82 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 83 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 84 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 85 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 86 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 87 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 88 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 89 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 90 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 91 Data
 * @text 歌曲 91 数据
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 92 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 93 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 94 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 95 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 96 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 97 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 98 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 99 Data
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @param Song 100 Data
 * @text 歌曲 100 数据
 * @parent ---Song List---
 * @desc Song data for this entry. Format:
 * filename; display name; volume; pitch; pan; description
 * @default
 *
 * @help
 * ============================================================================
 * ▼ 介绍
 * ============================================================================
 *
 * 此插件添加了一个新菜单，您可以将播放器发送到该菜单。在其中，
 * 玩家将能够播放以前在游戏中遇到的任何歌曲
 * 您可以设置文件名，显示歌曲名称，音量，音高，声像，
 * 甚至帮助描述何时重播歌曲。
 *
 * 这是Chickie和Yanfly的协作插件
 *
 * ============================================================================
 * ▼ 指示
 * ============================================================================
 *
 * 音乐菜单中显示的歌曲将仅是您在其中列出的歌曲
 * 插件参数标记为宋 x 数据。
 *
 * 输入歌曲数据时，必须以特定格式完成：
 *
 *   filename; display name; volume; pitch; pan; description
 *
 *   filename
 *   - 这是歌曲的文件名。这必须区分大小写，并且必须
 *   不包括文件扩展名。例如，theme.mp3 将写为参数主题
 *
 *   display name
 *   - 这是游戏音乐菜单中显示的名称。这没有
 *   对实际歌曲本身的影响。
 *
 *   volume
 *   - 这将是歌曲将在音乐菜单中播放的音量
 *   现场。使用 0 到 100 之间的 integar 值作为插件参数。
 *
 *   pitch
 *   - 这是音乐菜单中为歌曲播放的音高。使用
 *   插件参数的 integar 值从 0 到 200。
 *
 *   pan
 *   - 这是应用于音乐菜单中歌曲的平移。使用值
 *   插件参数从 -100 到 100。
 *
 *   description
 *   - 选择歌曲时显示的帮助说明。帮助
 *     描述将出现在屏幕顶部。您可以使用任何类型的
 *     此设置所需的文本代码。
 *
 * ============================================================================
 * 主菜单管理器 - 定位音乐菜单
 * ============================================================================
 *
 * 对于那些使用主菜单管理器并希望定位音乐的人
 * 菜单命令在您想要的位置，使用以下格式：
 *
 *       Name: "Music Menu"
 *     Symbol: musicMenu
 *       Show: $gameSwitches.value(Insert a Switch ID to show this command)
 *    Enabled: $gameSwitches.value(Insert a Switch ID to enable this command)
 *        Ext: 
 *  Main Bind: this.commandMusicMenu.bind(this)
 * Actor Bind: 
 *
 * 将上述设置插入主菜单管理器插槽中。只要你复制
 * 确切的设置到你需要它的地方，它会出现在使用时
 * 所有命名，启用，禁用，隐藏和显示效果由
 * 插件参数。
 *
 * 请记住从插件参数中关闭“自动添加菜单”。
 *
 * ============================================================================
 * ▼ 插件指令
 * ============================================================================
 *
 *
 *   GoToMusicMenu
 *   - 将播放器发送到音乐菜单场景。
 *
 *   AllMusicMenuSongs
 *   - 为播放器解锁所有音乐，而无需玩家听到
 *   在游戏中至少一次。
 *
 *   NormalMusicMenuSongs
 *   - 删除全部解锁设置。播放器现在需要听到音乐
 *     游戏至少一次解锁歌曲。这不会删除
 *     解锁的歌曲条目。
 *
 *   UnlockMusicMenuSong x
 *   UnlockMusicMenuSong x x x
 *   - 这将解锁游戏的歌曲 ID x。使用多个 x 解锁
 *     一次一组歌曲。x 将引用在插件中找到的 ID
 *     参数。引用的歌曲将在玩家不需要的情况下解锁
 *     在游戏中至少听到一次歌曲。
 *
 * ============================================================================
 *  ▼ 更新
 * ============================================================================
 *
 * Version 1.01:
 * - Updated for RPG Maker MV version 1.5.0.
 *
 * Version 1.00:
 * - Finished Plugin!
 * ============================================================================
 *  YEP官网：http://yanfly.moe/yep
 *  插件作者：Yanfly
 *  汉化插件：云书 
 *  使用条款：除非另有说明，否则 Yanfly 
 *  使用条款：http://www.yanfly.moe/wiki/Category:Yanfly_Engine_Plugins#Terms_of_Use
 *  声明：仅用于汉化参考，如发布游戏到官网下载原版插件。
 */
//=============================================================================

//=============================================================================
// Parameter Variables
//=============================================================================

Yanfly.Parameters = PluginManager.parameters('YEP_MusicMenu');
Yanfly.Param = Yanfly.Param || {};

Yanfly.Param.MusicMenuIcon = Number(Yanfly.Parameters['Music Icon']);
Yanfly.Param.MusicMenuHiddenName = String(Yanfly.Parameters['Hidden Name']);
Yanfly.Param.MusicMenuHiddenHelp = String(Yanfly.Parameters['Hidden Help']);

Yanfly.SetupMusicMenuParameters = function() {
  Yanfly.Param.MusicMenuSongFilenameList = [''];
  Yanfly.Param.MusicMenuSongList = [['']];
  for (var i = 1; i < 101; i++) {
    var paramName = 'Song ' + i + ' Data';
    var paramStr = String(Yanfly.Parameters[paramName]);
    var paramData = paramStr.split(';')
    Yanfly.Param.MusicMenuSongList.push(paramData);
    Yanfly.Param.MusicMenuSongFilenameList.push(paramData[0]);
  }
}

Yanfly.SetupMusicMenuParameters();

//=============================================================================
// AudioManager
//=============================================================================

Yanfly.MusicMenu.AudioManager_playBgm = AudioManager.playBgm;
AudioManager.playBgm = function(bgm, pos) {
  Yanfly.MusicMenu.AudioManager_playBgm.call(this, bgm, pos);
  var bgmName = bgm.name;
  if (bgmName && Yanfly.Param.MusicMenuSongFilenameList.contains(bgmName)) {
    if ($gameSystem) {
      var index = Yanfly.Param.MusicMenuSongFilenameList.indexOf(bgmName);
      $gameSystem.unlockMusicMenuSong(index);
    }
  }
};

//=============================================================================
// Game_System
//=============================================================================

Yanfly.MusicMenu.Game_System_initialize = Game_System.prototype.initialize;
Game_System.prototype.initialize = function() {
  Yanfly.MusicMenu.Game_System_initialize.call(this);
  this.initMusicMenuSettings();
};

Game_System.prototype.initMusicMenuSettings = function() {
  this._unlockedMusicMenuSongs = [];
  this._unlockAllMusicMenuSongs = false;
};

Game_System.prototype.getUnlockedMusicMenuSongs = function() {
  if (this._unlockedMusicMenuSongs === undefined) {
    this.initMusicMenuSettings();
  }
  return this._unlockedMusicMenuSongs;
};

Game_System.prototype.unlockMusicMenuSong = function(id) {
  if (this._unlockedMusicMenuSongs === undefined) {
    this.initMusicMenuSettings();
  }
  if (this._unlockedMusicMenuSongs.contains(id)) {
    return;
  } else {
    this._unlockedMusicMenuSongs.push(id);
  }
};

Game_System.prototype.isUnlockedMusicMenuSong = function(id) {
  if (this._unlockedMusicMenuSongs === undefined) {
    this.initMusicMenuSettings();
  }
  if (this.isUnlockedAllMusicMenuSongs()) {
    return true;
  }
  return this._unlockedMusicMenuSongs.contains(id);
};

Game_System.prototype.unlockAllMusicMenuSongs = function(value) {
  if (this._unlockedMusicMenuSongs === undefined) {
    this.initMusicMenuSettings();
  }
  this._unlockAllMusicMenuSongs = value;
};

Game_System.prototype.isUnlockedAllMusicMenuSongs = function() {
  if (this._unlockedMusicMenuSongs === undefined) {
    this.initMusicMenuSettings();
  }
  return this._unlockAllMusicMenuSongs;
};

//=============================================================================
// Game_Interpreter
//=============================================================================

Yanfly.MusicMenu.Game_Interpreter_pluginCommand =
    Game_Interpreter.prototype.pluginCommand;
Game_Interpreter.prototype.pluginCommand = function(command, args) {
  Yanfly.MusicMenu.Game_Interpreter_pluginCommand.call(this, command, args);
  if (command === 'GoToMusicMenu') {
    SceneManager.push(Scene_MusicMenu);
  }
  if (command === 'AllMusicMenuSongs') {
    $gameSystem.unlockAllMusicMenuSongs(true);
  }
  if (command === 'NormalMusicMenuSongs') {
    $gameSystem.unlockAllMusicMenuSongs(false);
  }
  if (command === 'UnlockMusicMenuSong') {
    for (var i = 0; i < args.length; i++) {
      var songId = args[i];
      if (songId > 0) {
        $gameSystem.unlockMusicMenuSong(parseInt(songId));
      }
    }
  }
};

//=============================================================================
// Window_MusicMenuList
//=============================================================================

function Window_MusicMenuList() {
    this.initialize.apply(this, arguments);
}

Window_MusicMenuList.prototype = Object.create(Window_Command.prototype);
Window_MusicMenuList.prototype.constructor = Window_MusicMenuList;

Window_MusicMenuList.prototype.initialize = function(helpWindow) {
  this._helpWindow = helpWindow;
  Window_Command.prototype.initialize.call(this, 0, helpWindow.height);
  this.setHelpWindow(helpWindow);
};

Window_MusicMenuList.prototype.windowWidth = function() {
  return Graphics.boxWidth;
};

Window_MusicMenuList.prototype.windowHeight = function() {
  return Graphics.boxHeight - this._helpWindow.height;
};

Window_MusicMenuList.prototype.makeCommandList = function() {
  var array = Yanfly.Param.MusicMenuSongList;
  var length = array.length;
  for (var i = 0; i < length; ++i) {
    var data = array[i];
    if (data.length > 1) {
      var ext = {
        name: data[0],
        volume: data[2],
        pitch: data[3],
        pan: data[4],
        description: ''
      }
      if ($gameSystem.isUnlockedMusicMenuSong(i)) {
        var name = data[1].trim();
        ext.description = data[5].trim();
        var enabled = true;
      } else {
        var name = Yanfly.Param.MusicMenuHiddenName.trim();
        ext.description = Yanfly.Param.MusicMenuHiddenHelp.trim();
        var enabled = false;
      }
      this.addCommand(name, 'playsong', enabled, ext);
    }
  }
};

Window_MusicMenuList.prototype.updateHelp = function() {
  this.setHelpWindowItem(this.currentExt());
};

Window_MusicMenuList.prototype.drawItem = function(index) {
  var rect = this.itemRectForText(index);
  var align = this.itemTextAlign();
  this.resetTextColor();
  this.changePaintOpacity(this.isCommandEnabled(index));
  this.drawIcon(Yanfly.Param.MusicMenuIcon, rect.x + 2, rect.y + 2);
  var ibw = Window_Base._iconWidth + 4;
  var name = this.commandName(index);
  this.drawText(name, rect.x + ibw, rect.y, rect.width - ibw, align);
};

//=============================================================================
// Scene_Menu
//=============================================================================

Scene_Menu.prototype.commandMusicMenu = function() {
  SceneManager.push(Scene_MusicMenu);
};

//=============================================================================
// Scene_MusicMenu
//=============================================================================

function Scene_MusicMenu() {
  this.initialize.apply(this, arguments);
}

Scene_MusicMenu.prototype = Object.create(Scene_MenuBase.prototype);
Scene_MusicMenu.prototype.constructor = Scene_MusicMenu;

Scene_MusicMenu.prototype.initialize = function() {
  Scene_MenuBase.prototype.initialize.call(this);
};

Scene_MusicMenu.prototype.create = function() {
  Scene_MenuBase.prototype.create.call(this);
  this.saveBgmAndBgs();
  AudioManager.fadeOutBgm(1)
  this.createHelpWindow();
  this.createMusicListWindow();
};

Scene_MusicMenu.prototype.saveBgmAndBgs = function() {
  this._mapBgm = AudioManager.saveBgm();
  this._mapBgs = AudioManager.saveBgs();
};

Scene_MusicMenu.prototype.replayBgmAndBgs = function() {
  if (this._mapBgm) {
    AudioManager.replayBgm(this._mapBgm);
  } else {
    AudioManager.stopBgm();
  }
  if (this._mapBgs) {
    AudioManager.replayBgs(this._mapBgs);
  }
};

Scene_MusicMenu.prototype.createMusicListWindow = function() {
  this._musicListWindow = new Window_MusicMenuList(this._helpWindow);
  this.addWindow(this._musicListWindow);
  this._musicListWindow.setHandler('cancel', this.exitScene.bind(this));
  this._musicListWindow.setHandler('playsong', this.playSong.bind(this));
};

Scene_MusicMenu.prototype.exitScene = function() {
  this.replayBgmAndBgs();
  this.popScene();
};

Scene_MusicMenu.prototype.playSong = function() {
  var songData = this._musicListWindow.currentExt();
  AudioManager.playBgm(songData);
  this._musicListWindow.activate();
};

//=============================================================================
// End of File
//=============================================================================
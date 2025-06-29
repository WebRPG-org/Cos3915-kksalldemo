/*:
-------------------------------------------------------------------------
@title Large Choices
@author Hime --> HimeWorks (http://himeworks.com)
@version 1.2
@date Jul 17, 2016
@filename HIME_LargeChoices.js
@url http://himeworks.com/2015/10/large-choices-mv/

If you enjoy my work, consider supporting me on Patreon!

* https://www.patreon.com/himeworks

If you have any questions or concerns, you can contact me at any of
the following sites:

* Main Website: http://himeworks.com
* Facebook: https://www.facebook.com/himeworkscom/
* Twitter: https://twitter.com/HimeWorks
* Youtube: https://www.youtube.com/c/HimeWorks
* Tumblr: http://himeworks.tumblr.com/

-------------------------------------------------------------------------------
@plugindesc v1.2 - 将多个显示选择命令合并为一个
@help 
-------------------------------------------------------------------------------
== 描述 ==

默认情况下，RPG Maker在创建时只为你提供了6个选择。
显示选择的命令。

这个脚本允许你通过将多个
显示选择命令到一个单一的、大的列表中。

为了正确地设置选择设置，如默认选择或
取消选择，请阅读 "用法 "一节以了解更多信息。

如果你想有两个或更多独立的选择，请在它们之间插入一个注释。
这样它们就不会被合并在一起。

==使用条款 ==

- 在非商业项目中免费使用并注明出处
- 商业使用请联系我

== 更改日志 ==

1.2 - 2016年7月14日
  *修复了在 "事件测试 "期间，如果存在选择，游戏会崩溃的错误
1.1 - 2015年12月22日
  * 修复了扩展选择的 "默认 "选择#1没有任何作用的问题
  * 修复了扩展选择中的 "取消 "选择1没有作用的问题  
1.0 - 2015年10月23日
  * 初次发布
 
== 使用方法 == 

-- 合并选择 --

要组合选择，首先要创建一个 "显示选择 "命令，并填入你的
选项。要增加更多的选择，可以创建另一个显示选择命令并填写
填入你的选项。游戏会自动为你组合这些选项。

--自定义默认选择 --

默认选择是相对于选择命令而言的，该选择
属于的选择命令。

假设你有如下8个选择，分属于两个选择命令。

显示选择#1
  选择1
  选择2
  选择3
  选择4
  选择5
  选择6
显示选择#2
  选择7
  选择8
  
而你想把选择7设置为默认选择。也就是说，当你
运行这个事件时，选择7将被默认突出显示。

为了达到这个目的，请将第二组选项的默认选择设置为 "选择2"，并将第一组设置为 "无"。
的默认选择为 "选择2"，并将第一组设置为 "无"。该引擎将
自动更新默认选择，所以你需要确保它
选择正确的选项。

--自定义取消选择 --

拥有一个自定义的取消选择与默认选择类似：选择
适当的选择，然后确保所有其他的选择都是不允许的。

如果你需要使用一个 "取消分支"，确保只有最后一组
有这个选项，而之前的取消选项是不允许的。
 */ 
// =============================================================================
// Rest of Script
// =============================================================================
var Imported = Imported || {} ;
var TH = TH || {};
Imported.TH_LargeChoices = 1;
TH.LargeChoices = TH.LargeChoices || {};

(function($) {
  var _TH_Game_Interpreter_setupChoices = Game_Interpreter.prototype.setupChoices;
  Game_Interpreter.prototype.setupChoices = function(params) {  
    params = this.combineChoices()
    _TH_Game_Interpreter_setupChoices.call(this, params)      
  };

  Game_Interpreter.prototype.combineChoices = function(params) {  
    /* IMPORTANT If we don't clone this, we will modify the event permanently */
    this._list = JSON.parse(JSON.stringify(this._list))
    var currIndex = this._index
    var numChoices = 0;
    var firstCmd = this._list[this._index];    
    this._index++;
    while (this._index < this._list.length) {
      var cmd = this._list[this._index];
      var nextCmd = this._list[this._index+1];
      if (cmd.indent === this._indent)
        /* Reached "End Choices" command. See if next command is "Show Choices" */
        if (cmd.code === 404 && (nextCmd === undefined || nextCmd.code !== 102)) {
          break;
        }
        else if (cmd.code === 102) {

          /* Update cancel choice.
           * -2 is "cancel"
           * -1 is "disallow"
           * 0 to 5 are zero-indexed choices
           */
          var cancelType = cmd.parameters[1]
          if (cancelType > -1) {
            firstCmd.parameters[1] = cancelType + numChoices
          }
          else if (cancelType === -2) {
            firstCmd.parameters[1] = cancelType;            
          }
          
          /* Update default choice */
          var defaultType = cmd.parameters[2]
          if (defaultType > -1) {
            firstCmd.parameters[2] = defaultType + numChoices;
          }
          
          /* Add all of the parameters to the current command */
          var options = cmd.parameters[0];                    
          for (var i = 0; i < options.length; i++) {
            firstCmd.parameters[0].push(options[i]);
          }    
          
          /* Delete the "end choice" and "show choice" commands */
          this._list.splice(this._index - 1, 2)
          this._index -= 2;
        }
        
        /* Update the branch number */
        else if (cmd.code === 402) {          
          cmd.parameters[0] = numChoices;
          numChoices++;
        }
        this._index++;
      }
    /* Go back to where we left off */
    this._index = currIndex;    
    
    /* Return the new parameters for the first choice command */
    return firstCmd.parameters;
  }  
}(TH.LargeChoices));
import {load} from 'cheerio';
/** Detail notices belong to an obsolete Book's cover, not every chapter. Source Markdown stays immutable.
 * @param {string} html
 * @param {{lifecycle?: string,reason?: string,isBook?: boolean,isChapter?: boolean}} options
 * @returns {{html:string,show:boolean,reason?:string,id?:string,consolidated?:boolean}}
 */
export function lifecyclePresentation(html,{lifecycle,reason,isBook=false,isChapter=false}={}){
 if(lifecycle!=='obsolete'||!isBook)return {html,show:lifecycle!=='active',reason};
 const $=load(html,null,false),embedded=$('aside.case-position-note'),id=embedded.find('[id]').first().attr('id');
 embedded.remove();
 if(isChapter)return {html:$.html(),show:false};
 const context=(reason||'過去の技術環境における実務記録です。').split('。')[0]+'。';
 return {html:$.html(),show:true,id,reason:context+'当時の制約と設計判断を示す事例として掲載しています。',consolidated:true};
}

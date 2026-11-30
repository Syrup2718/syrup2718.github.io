/**
 * 計算 Markdown 文章的字數：中日韓文字每個字算 1，英文、數字每個單字算 1。
 * 會先去掉程式碼區塊、HTML、圖片、連結網址、frontmatter 等不屬於正文的部分。
 */
export function countWords(markdown: string | undefined): number {
	if (!markdown) return 0;

	const text = markdown
		.replace(/^---[\s\S]*?\n---/, '') // frontmatter
		.replace(/```[\s\S]*?```/g, ' ') // 程式碼區塊
		.replace(/~~~[\s\S]*?~~~/g, ' ')
		.replace(/`[^`\n]*`/g, ' ') // 行內程式碼
		.replace(/<!--[\s\S]*?-->/g, ' ') // 註解
		.replace(/<[^>]+>/g, ' ') // HTML 標籤
		.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ') // 圖片
		.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') // 連結只留文字
		.replace(/https?:\/\/\S+/g, ' ') // 裸網址
		.replace(/^\s*(import|export)\s.*$/gm, ' '); // MDX import/export

	const cjk = text.match(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/gu)?.length ?? 0;
	const words =
		text
			.replace(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/gu, ' ')
			.match(/[\p{L}\p{N}]+(?:['’.-][\p{L}\p{N}]+)*/gu)?.length ?? 0;

	return cjk + words;
}

export type Format = "heading" | "bold" | "italic" | "strike" | "quote" | "bullets" | "numbers" | "link" | "code" | "table";

export function editMarkdown(body: string, start: number, end: number, action: Format, en: boolean) {
  const selected = body.slice(start, end);
  function replace(from: number, to: number, text: string, offset = 0, length = text.length) {
    const value = body.slice(0, from) + text + body.slice(to);
    return { value, start: from + offset, end: from + offset + length };
  }

  if (action === "link") {
    const label = selected || (en ? "Link text" : "連結文字");
    const url = "https://";
    return replace(start, end, "[" + label + "](" + url + ")", label.length + 3, url.length);
  }
  if (action === "table" || (action === "code" && selected.includes("\n"))) {
    const prefix = start && body[start-1] !== "\n" ? "\n\n" : "";
    const table = en ? "| Item | Details |\n| --- | --- |\n| Name | Value |" :
      "| 項目 | 詳情 |\n| --- | --- |\n| 名稱 | 內容 |";
    if (action === "table") {
      const at = end && body[end-1] !== "\n" ? "\n\n" : "";
      return replace(end, end, at + table + "\n\n", at.length + 2, en ? 4 : 2);
    }
    const fence = "```\n";
    return replace(start, end, prefix + fence + selected + "\n" + fence, prefix.length + fence.length, selected.length);
  }
  const markers = { bold:"**", italic:"*", strike:"~~", code:"`" };
  if (action === "bold" || action === "italic" || action === "strike" || action === "code") {
    const mark = markers[action];
    const text = selected || (action === "code" ? "code" : en ? "Text" : "文字");
    if (selected && body.slice(0,start).endsWith(mark) && body.slice(end).startsWith(mark)) {
      return replace(start - mark.length, end + mark.length, selected);
    }
    return replace(start, end, mark + text + mark, mark.length, text.length);
  }

  const from = body.slice(0, start).lastIndexOf("\n") + 1;
  const last = end > start && body[end-1] === "\n" ? end - 1 : end;
  const newline = body.indexOf("\n", last);
  const to = newline < 0 ? body.length : newline;
  const lines = body.slice(from,to).split("\n");
  const prefix = (i: number) => action === "numbers" ? (i + 1) + ". " :
    action === "bullets" ? "- " : action === "quote" ? "> " : "## ";
  const remove = lines.every((line,i) => line.startsWith(prefix(i)));
  const text = lines.map((line,i) => remove ? line.slice(prefix(i).length) : prefix(i) + line).join("\n");
  return lines.length === 1 && !remove ? replace(from,to,text,prefix(0).length,lines[0].length) : replace(from,to,text);
}

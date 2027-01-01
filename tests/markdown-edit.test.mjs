import { test } from "node:test";
import assert from "node:assert/strict";
import { editMarkdown } from "../app/_community/markdown-edit.ts";

test("inline formatting preserves the selection and toggles off", () => {
  for (const [key,mark] of [["bold","**"],["italic","*"],["strike","~~"],["code","`"]]) {
    const result=editMarkdown("A園區B",1,3,key,false);
    assert.equal(result.value,"A"+mark+"園區"+mark+"B");
    assert.deepEqual(editMarkdown(result.value,result.start,result.end,key,false),{value:"A園區B",start:1,end:3});
  }
});

test("formatting multiple lines respects a trailing selection boundary", () => {
  const value="Intro\nTea\nCoffee\nEnd";
  const list=editMarkdown(value,6,17,"numbers",true);
  assert.equal(list.value,"Intro\n1. Tea\n2. Coffee\nEnd");
  assert.equal(editMarkdown(list.value,list.start,list.end,"numbers",true).value,value);
  assert.equal(editMarkdown("A\nB",2,2,"heading",true).value,"A\n## B");
  assert.equal(editMarkdown("A\nB",0,3,"quote",true).value,"> A\n> B");
});

test("links and tables select editable placeholders without discarding nearby text", () => {
  const link=editMarkdown("Read more.",5,9,"link",true);
  assert.equal(link.value,"Read [more](https://).");
  assert.equal(link.value.slice(link.start,link.end),"https://");
  const table=editMarkdown("保留",0,2,"table",false);
  assert.ok(table.value.startsWith("保留\n\n| 項目"));
  assert.equal(table.value.slice(table.start,table.end),"項目");
});

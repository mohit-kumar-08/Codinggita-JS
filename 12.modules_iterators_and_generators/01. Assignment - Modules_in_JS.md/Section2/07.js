// Q7. Answer the following in one or two lines each:
// a) Can a file have more than one default export?
// b) Are imported values read-only? What happens if you try to reassign them?
// c) Why do we write type="module" in the <script> tag when using modules in the browser?
// d) What does import * as tools from "./utils.js" do?

//a) No, a file can't have more than one default export.

//b) Yes, imported values are read-only. No, we can't reassign them.

//c) we write `type="module"` in the `<script>` tag when using modules in the browser so that the browser know that the file use import/export 

//d) It imports all exports of the file utils.js and they all can be accessed by `tools.exportName`.

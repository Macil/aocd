/** Creates a new file with the given contents. Never overwrites existing files. */
export async function writeNewFile(fileName: string, contents: string) {
  await Deno.writeTextFile(fileName, contents, { createNew: true });
}

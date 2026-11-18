import JSZip from "jszip";

export async function readData(file) {
  const zip = await JSZip.loadAsync(file);

  const jsonFiles = Object.values(zip.files).filter(
    (entry) => !entry.dir && entry.name.toLowerCase().endsWith(".json"),
  );
  //   console.log(jsonFiles)
  console.log(
    jsonFiles.find((f) => f.name === "Activities/Activites_1/users/user.json"),
  );
  const account = JSON.parse(
    await zip.file("Activities/Activities_1/users/user.json").async("string"),
  );

  return {account};
}

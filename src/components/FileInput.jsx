export const FileInput = ({ onSubmit }) => {
  const handleInput = (e) => {
    const ext = ".zip";
    if (!e.target.files[0].name.endsWith(ext)) {
        console.log("not zip")
        return
    }
    onSubmit(e);
  };

  return (
    <input
      type="file"
      name="datazip"
      class=""
      accept="application/zip"
      onInput={handleInput}
    />
  );
};

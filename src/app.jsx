import { useState } from "react";
import { readData } from "./scripts";
import { FileInput } from "./components/FileInput";

export function App() {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    setLoading(true);
    console.log(e.target.files[0]);
    const curFile = e.target.files[0];
    setData(await readData(curFile));
    setLoading(false);
  };

  const { account } = data;

  return (
    <>
      <h1>Discord Stats</h1>
      <p>Discord data from the zip file</p>
      {!!account && (
        <>
          <img
            src={`https://cdn.discordapp.com/avatars/${account.discord_id}/${account.avatar}.webp?size=512`}
            alt=""
            width={256}
          />
          <h2>@{account.username}</h2>
          <p>id: {account.discord_id}</p>
          <p>Account created at: {account.created_at}</p>
        </>
      )}
      {loading ? <p>Loading... Please wait</p> : !account && (
        <section>
          <FileInput onSubmit={handleSubmit} />
          <div>
            <h3>How to request discord data</h3>
            <ol>
              <li>Go to your discord setting on app or website</li>
              <li>Go to "Data & Privacy" tab</li>
              <li>Scroll until you see "Request my data"</li>
              <li>Click on "Request Data"</li>
              <li>Follow the instructions on the screen</li>
              <li>
                Wait few days until you recieve an email from discord saying
                "Your Discord data package is ready!"
              </li>
              <li>Download the zip provided in the email</li>
              <li>Paste the zip file in the input box</li>
            </ol>
          </div>
        </section>
      )}
      <div>
        <p>All processing happens locally</p>
        <p>No user data is sent anywhere</p>
      </div>
    </>
  );
}

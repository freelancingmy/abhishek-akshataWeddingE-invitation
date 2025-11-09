import Body from "./Components/Body/Body";
import Ceremony from "./Components/Ceremony/Ceremony";
import Info from "./Components/Info/Info";
import Invite from "./Components/Invite/Invite";

export default function Home() {
  return (
    <div>
      <Body />
      <Info />
      <Ceremony />
      <Invite />
    </div>
  );
}

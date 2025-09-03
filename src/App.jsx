import ProviderRedux from "./providers/ProviderRedux";
import ProviderRouter from "./providers/ProviderRouter";

function App() {
  return (
    <ProviderRedux>
      <ProviderRouter />
    </ProviderRedux>
  );
}

export default App;

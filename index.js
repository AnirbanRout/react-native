import { registerRootComponent } from "expo";
import { Provider } from "react-redux";

import App from "./App";
// import store from './redux/Store';
import store from "./redux/ToDoStore";

const Root = () => (
  <Provider store={store}>
    <App />
  </Provider>
);

registerRootComponent(Root);

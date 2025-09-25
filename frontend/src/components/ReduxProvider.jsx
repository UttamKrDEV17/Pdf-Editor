"use client";
import { Provider } from "react-redux";
import { Store } from "@/store/store";

const store = Store();

export default function ReduxProvider({ children }) {
  return <Provider store={store}>{children}</Provider>;
}
import { createBrowserRouter } from "react-router-dom";
import Step1 from "./pages/step1";
import Step2 from "./pages/step2";
import Step3 from "./pages/step3";

const fakeFetch = (data, delay = 1200) =>
  new Promise(res => setTimeout(() => res(data), delay));

export const router = createBrowserRouter([
  { path: "/", element: <Step1 /> },
  {
    path: "/step2",
    loader: () => fakeFetch({ countries: ["El Salvador", "Guatemala"] }),
    element: <Step2 />
  },
  {
    path: "/step3",
    loader: () => fakeFetch({ done: true }),
    element: <Step3 />
  }
]);
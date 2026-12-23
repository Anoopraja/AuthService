import { useEffect } from "react";
import { Loader } from "./feedback.jsx";

export default function LandingPage() {
  useEffect(() => {
    window.location.replace("/landing.html");
  }, []);

  return <Loader label="Loading Auth Console…"/>;
}
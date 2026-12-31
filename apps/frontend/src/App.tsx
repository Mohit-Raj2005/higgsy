import "./index.css";
import { Appbar } from "./components/Appbar";
import { BrowserRouter, Routes, Route } from "react-router";
import { Signup } from "./components/pages/SignUp";
import { Signin } from "./components/pages/SignIn";
import { VideoCreator } from "./components/pages/VideoCreator";
import { Dashboard } from "./components/pages/Dashboard";
import { LandingPage } from "./components/pages/Landing";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";


const queryClient = new QueryClient();
export function App() {
  return (   
          <div>
            <QueryClientProvider client={queryClient}>
                <BrowserRouter>
                <Appbar/>
                <Routes>
                  
                  <Route path="/" element={<LandingPage/>}/>
                  <Route path="/Signup" element={<Signup/>}/>
                  <Route path="/Signin" element={<Signin/>}/>
                  <Route path="/Videocreator" element={<VideoCreator/>}/>
                  <Route path="/Dashboard" element={<Dashboard/>}/>
                </Routes>
                </BrowserRouter>
            </QueryClientProvider>
          </div>
  );}

export default App;

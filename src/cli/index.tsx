#!/usr/bin/env node
import React, { useState, useEffect } from "react";
import { render, Box, Text } from "ink";
import { connectDB } from "../db/connection.js";
import { DashboardLayout } from "./components/DashboardLayout.js";
import Spinner from "ink-spinner";

const App = () => {
  const [appState, setAppState] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const init = async () => {
      try {
        await connectDB();
        setTimeout(() => setAppState("ready"), 300);
      } catch (err: any) {
        setErrorMessage(err.message);
        setAppState("error");
      }
    };
    init();
  }, []);

  if (appState === "loading") {
    return (
      <Box
        flexDirection='column'
        alignItems='center'
        justifyContent='center'
        height={20}>
        <Box marginBottom={1}>
          <Text bold color='white'>
            Cold Email Generator Pro
          </Text>
        </Box>
        <Box>
          <Text color='cyan'>
            <Spinner type='dots' />
          </Text>
          <Text dimColor> Connecting to database...</Text>
        </Box>
      </Box>
    );
  }

  if (appState === "error") {
    return (
      <Box
        flexDirection='column'
        alignItems='center'
        justifyContent='center'
        height={20}>
        <Box marginBottom={1}>
          <Text bold color='red'>
            Connection Failed
          </Text>
        </Box>
        <Text color='red'>{errorMessage}</Text>
        <Box marginTop={1}>
          <Text dimColor>Press Ctrl+C to exit</Text>
        </Box>
      </Box>
    );
  }

  return <DashboardLayout onExit={() => process.exit(0)} />;
};

render(<App />);

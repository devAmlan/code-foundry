#!/usr/bin/env node

import { Command } from "commander";
import { runTest } from "./commands/test";

const program = new Command();

program.command("test").action(runTest);

program.parse();

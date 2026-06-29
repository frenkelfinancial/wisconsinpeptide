"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Certificate,
  MagnifyingGlass,
  CheckCircle,
  Flask,
  Microscope,
  Shield,
  CaretDown,
  ArrowSquareOut,
} from "@phosphor-icons/react";
import { products } from "@/lib/products";

const BASE = "https://titratelab.com";

type COAEntry = { purity: string; lab: string; date: string; url: string };
type ProductCOAData = {
  method: string;
  topPurity: string;
  topUrl: string;
  coaPageUrl: string;
  entries: COAEntry[];
};

const coaData: Record<string, ProductCOAData> = {
  retatrutide: {
    method: "HPLC-MS", topPurity: "99.9%", topUrl: `${BASE}/research/coa/23938`,
    coaPageUrl: `${BASE}/coa/retatrutide`,
    entries: [
      { purity: "99.9%",    lab: "LabE",     date: "2026-06-22", url: `${BASE}/research/coa/23938` },
      { purity: "99.9%",    lab: "LabE",     date: "2026-06-22", url: `${BASE}/research/coa/23930` },
      { purity: "99.9%",    lab: "LabE",     date: "2026-06-22", url: `${BASE}/research/coa/23926` },
      { purity: "99.9%",    lab: "LabE",     date: "2026-06-22", url: `${BASE}/research/coa/23913` },
      { purity: "99.9%",    lab: "LabE",     date: "2026-06-22", url: `${BASE}/research/coa/23911` },
      { purity: "99.9%",    lab: "LabE",     date: "2026-06-22", url: `${BASE}/research/coa/23908` },
      { purity: "99.9%",    lab: "LabE",     date: "2026-06-22", url: `${BASE}/research/coa/23904` },
      { purity: "99.472%",  lab: "Janoshik", date: "2026-06-23", url: `${BASE}/research/coa/23855` },
      { purity: "99.4%",    lab: "LabE",     date: "2026-06-22", url: `${BASE}/research/coa/23903` },
    ],
  },
  tirzepatide: {
    method: "HPLC-MS", topPurity: "99.907%", topUrl: `${BASE}/research/coa/23979`,
    coaPageUrl: `${BASE}/coa/tirzepatide`,
    entries: [
      { purity: "99.907%", lab: "Janoshik", date: "2026-06-26", url: `${BASE}/research/coa/23979` },
      { purity: "99.9%",   lab: "LabE",     date: "2026-06-22", url: `${BASE}/research/coa/23970` },
      { purity: "99.9%",   lab: "LabG",     date: "2026-06-17", url: `${BASE}/research/coa/23967` },
      { purity: "99.845%", lab: "Janoshik", date: "2026-06-23", url: `${BASE}/research/coa/23854` },
      { purity: "99.828%", lab: "Janoshik", date: "2026-06-26", url: `${BASE}/research/coa/23865` },
      { purity: "99.8%",   lab: "LabG",     date: "2026-06-17", url: `${BASE}/research/coa/23966` },
      { purity: "99.8%",   lab: "LabG",     date: "2026-06-17", url: `${BASE}/research/coa/23964` },
      { purity: "99.7%",   lab: "LabG",     date: "2026-06-17", url: `${BASE}/research/coa/23965` },
    ],
  },
  semaglutide: {
    method: "HPLC-MS", topPurity: "99.9%", topUrl: `${BASE}/research/coa/14540`,
    coaPageUrl: `${BASE}/coa/semaglutide`,
    entries: [
      { purity: "99.9%",   lab: "LabE",     date: "2026-06-01", url: `${BASE}/research/coa/14540` },
      { purity: "99.9%",   lab: "LabE",     date: "2026-05-13", url: `${BASE}/research/coa/13477` },
      { purity: "99.9%",   lab: "LabE",     date: "2026-05-06", url: `${BASE}/research/coa/13353` },
      { purity: "99.9%",   lab: "LabE",     date: "2026-05-05", url: `${BASE}/research/coa/13084` },
      { purity: "99.9%",   lab: "LabE",     date: "2026-04-28", url: `${BASE}/research/coa/22092` },
      { purity: "99.8%",   lab: "LabG",     date: "2026-06-12", url: `${BASE}/research/coa/22090` },
      { purity: "99.7%",   lab: "LabE",     date: "2026-06-02", url: `${BASE}/research/coa/22091` },
      { purity: "99.653%", lab: "Janoshik", date: "2026-05-18", url: `${BASE}/research/coa/13229` },
      { purity: "99.482%", lab: "Janoshik", date: "2026-04-30", url: `${BASE}/research/coa/13121` },
    ],
  },
  cagrilintide: {
    method: "HPLC-MS", topPurity: "99.959%", topUrl: `${BASE}/research/coa/13492`,
    coaPageUrl: `${BASE}/coa/cagrilintide`,
    entries: [
      { purity: "99.959%", lab: "Janoshik", date: "2026-05-11", url: `${BASE}/research/coa/13492` },
      { purity: "99.908%", lab: "Janoshik", date: "2026-06-10", url: `${BASE}/research/coa/14812` },
      { purity: "99.9%",   lab: "LabE",     date: "2026-05-08", url: `${BASE}/research/coa/13807` },
      { purity: "99.9%",   lab: "LabE",     date: "2026-05-08", url: `${BASE}/research/coa/13278` },
      { purity: "99.9%",   lab: "LabE",     date: "2026-04-28", url: `${BASE}/research/coa/12542` },
      { purity: "99.8%",   lab: "LabE",     date: "2026-06-01", url: `${BASE}/research/coa/21750` },
      { purity: "99.6%",   lab: "LabG",     date: "2026-05-08", url: `${BASE}/research/coa/13258` },
      { purity: "99.04%",  lab: "Janoshik", date: "2026-05-13", url: `${BASE}/research/coa/14441` },
    ],
  },
  "bpc-157": {
    method: "HPLC-MS", topPurity: "99.903%", topUrl: `${BASE}/research/coa/23980`,
    coaPageUrl: `${BASE}/coa/bpc-157`,
    entries: [
      { purity: "99.903%", lab: "Janoshik", date: "2026-06-25", url: `${BASE}/research/coa/23980` },
      { purity: "99.9%",   lab: "LabE",     date: "2026-06-22", url: `${BASE}/research/coa/23879` },
      { purity: "99.9%",   lab: "LabE",     date: "2026-06-17", url: `${BASE}/research/coa/21735` },
      { purity: "99.9%",   lab: "LabE",     date: "2026-06-17", url: `${BASE}/research/coa/21707` },
      { purity: "99.68%",  lab: "Janoshik", date: "2026-06-16", url: `${BASE}/research/coa/23878` },
      { purity: "99.676%", lab: "Janoshik", date: "2026-06-23", url: `${BASE}/research/coa/23859` },
      { purity: "99.4%",   lab: "LabE",     date: "2026-06-17", url: `${BASE}/research/coa/21703` },
      { purity: "98.3%",   lab: "LabE",     date: "2026-06-17", url: `${BASE}/research/coa/21722` },
    ],
  },
  "tb-500": {
    method: "HPLC-MS", topPurity: "99.9%", topUrl: `${BASE}/research/coa/22152`,
    coaPageUrl: `${BASE}/coa/tb-500`,
    entries: [
      { purity: "99.9%",   lab: "LabE",     date: "2026-06-12", url: `${BASE}/research/coa/22152` },
      { purity: "99.749%", lab: "Janoshik", date: "2026-06-10", url: `${BASE}/research/coa/14810` },
      { purity: "99.7%",   lab: "LabG",     date: "2026-06-08", url: `${BASE}/research/coa/22144` },
      { purity: "99.7%",   lab: "LabG",     date: "2026-06-08", url: `${BASE}/research/coa/22126` },
      { purity: "99.7%",   lab: "LabG",     date: "2026-06-06", url: `${BASE}/research/coa/22121` },
      { purity: "99.4%",   lab: "LabE",     date: "2026-06-15", url: `${BASE}/research/coa/22135` },
      { purity: "97.5%",   lab: "LabE",     date: "2026-06-15", url: `${BASE}/research/coa/22161` },
      { purity: "97.5%",   lab: "LabE",     date: "2026-06-17", url: `${BASE}/research/coa/22162` },
    ],
  },
  wolverine: {
    method: "HPLC-MS", topPurity: "99.903%", topUrl: `${BASE}/research/coa/23980`,
    coaPageUrl: `${BASE}/coa/bpc-157`,
    entries: [
      { purity: "99.903%", lab: "Janoshik", date: "2026-06-25", url: `${BASE}/research/coa/23980` },
      { purity: "99.9%",   lab: "LabE",     date: "2026-06-22", url: `${BASE}/research/coa/23879` },
      { purity: "99.9%",   lab: "LabE",     date: "2026-06-17", url: `${BASE}/research/coa/21735` },
      { purity: "99.9%",   lab: "LabE",     date: "2026-06-12", url: `${BASE}/research/coa/22152` },
      { purity: "99.749%", lab: "Janoshik", date: "2026-06-10", url: `${BASE}/research/coa/14810` },
      { purity: "99.7%",   lab: "LabG",     date: "2026-06-08", url: `${BASE}/research/coa/22144` },
      { purity: "99.68%",  lab: "Janoshik", date: "2026-06-16", url: `${BASE}/research/coa/23878` },
      { purity: "99.676%", lab: "Janoshik", date: "2026-06-23", url: `${BASE}/research/coa/23859` },
    ],
  },
  "ghk-cu": {
    method: "HPLC-UV", topPurity: "99.9%", topUrl: `${BASE}/research/coa/23881`,
    coaPageUrl: `${BASE}/coa/ghk-cu`,
    entries: [
      { purity: "99.9%",   lab: "LabE",     date: "2026-06-22", url: `${BASE}/research/coa/23881` },
      { purity: "99.9%",   lab: "LabE",     date: "2026-06-16", url: `${BASE}/research/coa/23888` },
      { purity: "99.9%",   lab: "LabE",     date: "2026-06-16", url: `${BASE}/research/coa/23887` },
      { purity: "99.9%",   lab: "LabE",     date: "2026-06-16", url: `${BASE}/research/coa/23885` },
      { purity: "99.9%",   lab: "LabE",     date: "2026-06-16", url: `${BASE}/research/coa/23880` },
      { purity: "99.7%",   lab: "LabG",     date: "2026-06-17", url: `${BASE}/research/coa/23886` },
      { purity: "99.681%", lab: "Janoshik", date: "2026-06-24", url: `${BASE}/research/coa/23856` },
      { purity: "99.6%",   lab: "LabG",     date: "2026-06-17", url: `${BASE}/research/coa/23884` },
      { purity: "99.6%",   lab: "LabG",     date: "2026-06-16", url: `${BASE}/research/coa/23883` },
    ],
  },
  tesamorelin: {
    method: "HPLC-MS", topPurity: "99.9%", topUrl: `${BASE}/research/coa/22196`,
    coaPageUrl: `${BASE}/coa/tesamorelin`,
    entries: [
      { purity: "99.9%",   lab: "LabE",     date: "2026-06-15", url: `${BASE}/research/coa/22196` },
      { purity: "99.9%",   lab: "LabE",     date: "2026-06-15", url: `${BASE}/research/coa/22175` },
      { purity: "99.6%",   lab: "LabG",     date: "2026-06-17", url: `${BASE}/research/coa/23948` },
      { purity: "99.6%",   lab: "LabG",     date: "2026-06-17", url: `${BASE}/research/coa/23945` },
      { purity: "99.6%",   lab: "LabG",     date: "2026-06-16", url: `${BASE}/research/coa/23946` },
      { purity: "99.039%", lab: "Barn",     date: "2026-06-26", url: `${BASE}/research/coa/23978` },
      { purity: "97.644%", lab: "Janoshik", date: "2026-06-15", url: `${BASE}/research/coa/16612` },
      { purity: "93.1%",   lab: "LabE",     date: "2026-06-16", url: `${BASE}/research/coa/23947` },
    ],
  },
  ipamorelin: {
    method: "HPLC-MS", topPurity: "99.9%", topUrl: `${BASE}/research/coa/14673`,
    coaPageUrl: `${BASE}/coa/ipamorelin`,
    entries: [
      { purity: "99.9%",   lab: "LabG",     date: "2026-06-08", url: `${BASE}/research/coa/14673` },
      { purity: "99.9%",   lab: "LabE",     date: "2026-06-01", url: `${BASE}/research/coa/14489` },
      { purity: "99.9%",   lab: "LabE",     date: "2026-05-21", url: `${BASE}/research/coa/13886` },
      { purity: "99.795%", lab: "Janoshik", date: "2026-06-10", url: `${BASE}/research/coa/14814` },
      { purity: "99.791%", lab: "Janoshik", date: "2026-05-25", url: `${BASE}/research/coa/14827` },
      { purity: "99.8%",   lab: "LabG",     date: "2026-06-06", url: `${BASE}/research/coa/14674` },
      { purity: "99.7%",   lab: "LabE",     date: "2026-05-27", url: `${BASE}/research/coa/13902` },
      { purity: "99.5%",   lab: "LabE",     date: "2026-06-15", url: `${BASE}/research/coa/21879` },
      { purity: "99.5%",   lab: "LabE",     date: "2026-06-02", url: `${BASE}/research/coa/14488` },
    ],
  },
  "cjc-1295": {
    method: "HPLC-MS", topPurity: "99.9%", topUrl: `${BASE}/research/coa/21755`,
    coaPageUrl: `${BASE}/coa/cjc-1295`,
    entries: [
      { purity: "99.9%",   lab: "LabE",     date: "2026-06-12", url: `${BASE}/research/coa/21755` },
      { purity: "99.9%",   lab: "LabE",     date: "2026-05-20", url: `${BASE}/research/coa/21764` },
      { purity: "99.9%",   lab: "LabE",     date: "2026-05-13", url: `${BASE}/research/coa/13442` },
      { purity: "99.7%",   lab: "LabE",     date: "2026-06-01", url: `${BASE}/research/coa/21761` },
      { purity: "99.645%", lab: "Janoshik", date: "2026-05-14", url: `${BASE}/research/coa/13223` },
      { purity: "99.624%", lab: "Janoshik", date: "2026-06-01", url: `${BASE}/research/coa/20297` },
      { purity: "99.624%", lab: "Janoshik", date: "2026-06-01", url: `${BASE}/research/coa/20296` },
      { purity: "98.178%", lab: "Janoshik", date: "2026-05-04", url: `${BASE}/research/coa/20250` },
    ],
  },
  sermorelin: {
    method: "HPLC-MS", topPurity: "99.874%", topUrl: `${BASE}/research/coa/14137`,
    coaPageUrl: `${BASE}/coa/sermorelin`,
    entries: [
      { purity: "99.874%", lab: "Janoshik", date: "2026-05-11", url: `${BASE}/research/coa/14137` },
      { purity: "99.5%",   lab: "LabE",     date: "2026-06-04", url: `${BASE}/research/coa/14725` },
      { purity: "99.5%",   lab: "LabE",     date: "2026-06-04", url: `${BASE}/research/coa/14724` },
      { purity: "99.401%", lab: "Janoshik", date: "2026-04-07", url: `${BASE}/research/coa/11894` },
      { purity: "99.305%", lab: "Janoshik", date: "2026-04-10", url: `${BASE}/research/coa/10218` },
      { purity: "99.257%", lab: "Janoshik", date: "2026-04-07", url: `${BASE}/research/coa/11895` },
      { purity: "99.213%", lab: "Janoshik", date: "2026-05-04", url: `${BASE}/research/coa/20261` },
      { purity: "96.3%",   lab: "LabE",     date: "2026-04-23", url: `${BASE}/research/coa/14024` },
    ],
  },
  "mots-c": {
    method: "HPLC-MS", topPurity: "99.7%", topUrl: `${BASE}/research/coa/14490`,
    coaPageUrl: `${BASE}/coa/mots-c`,
    entries: [
      { purity: "99.7%",   lab: "LabE",     date: "2026-05-31", url: `${BASE}/research/coa/14490` },
      { purity: "99.6%",   lab: "LabE",     date: "2026-05-13", url: `${BASE}/research/coa/21907` },
      { purity: "99.439%", lab: "Janoshik", date: "2026-06-25", url: `${BASE}/research/coa/23981` },
      { purity: "99.4%",   lab: "LabE",     date: "2026-06-02", url: `${BASE}/research/coa/21906` },
      { purity: "99.298%", lab: "Janoshik", date: "2026-05-25", url: `${BASE}/research/coa/14578` },
      { purity: "99.174%", lab: "Janoshik", date: "2026-06-10", url: `${BASE}/research/coa/14811` },
      { purity: "99.139%", lab: "Janoshik", date: "2026-05-14", url: `${BASE}/research/coa/13237` },
      { purity: "99.055%", lab: "Janoshik", date: "2026-05-13", url: `${BASE}/research/coa/14443` },
      { purity: "98.7%",   lab: "LabE",     date: "2026-06-12", url: `${BASE}/research/coa/21905` },
    ],
  },
  "ss-31": {
    method: "HPLC-MS", topPurity: "99.9%", topUrl: `${BASE}/research/coa/22110`,
    coaPageUrl: `${BASE}/coa/ss-31`,
    entries: [
      { purity: "99.9%",   lab: "LabE",     date: "2026-05-13", url: `${BASE}/research/coa/22110` },
      { purity: "99.843%", lab: "Janoshik", date: "2026-04-20", url: `${BASE}/research/coa/12219` },
      { purity: "99.811%", lab: "Barn",     date: "2026-04-20", url: `${BASE}/research/coa/23552` },
      { purity: "99.74%",  lab: "Janoshik", date: "2026-04-16", url: `${BASE}/research/coa/11908` },
      { purity: "99.727%", lab: "Janoshik", date: "2026-04-24", url: `${BASE}/research/coa/11900` },
      { purity: "99.699%", lab: "Janoshik", date: "2026-04-24", url: `${BASE}/research/coa/13513` },
      { purity: "99.5%",   lab: "LabE",     date: "2026-06-12", url: `${BASE}/research/coa/22109` },
      { purity: "98.7%",   lab: "LabE",     date: "2026-04-23", url: `${BASE}/research/coa/22111` },
    ],
  },
  "nad-plus": {
    method: "HPLC-UV", topPurity: "99.762%", topUrl: `${BASE}/research/coa/12955`,
    coaPageUrl: `${BASE}/coa/nad`,
    entries: [
      { purity: "99.762%", lab: "Janoshik", date: "2026-04-09", url: `${BASE}/research/coa/12955` },
      { purity: "—",       lab: "Janoshik", date: "2026-06-23", url: `${BASE}/research/coa/23857` },
      { purity: "—",       lab: "Janoshik", date: "2026-05-15", url: `${BASE}/research/coa/14826` },
      { purity: "—",       lab: "Janoshik", date: "2026-05-14", url: `${BASE}/research/coa/14244` },
      { purity: "—",       lab: "Janoshik", date: "2026-05-04", url: `${BASE}/research/coa/20259` },
      { purity: "—",       lab: "Janoshik", date: "2026-05-04", url: `${BASE}/research/coa/20258` },
      { purity: "—",       lab: "Janoshik", date: "2026-04-09", url: `${BASE}/research/coa/7407` },
    ],
  },
  epithalon: {
    method: "HPLC-MS", topPurity: "99.623%", topUrl: `${BASE}/research/coa/14438`,
    coaPageUrl: `${BASE}/coa/epithalon`,
    entries: [
      { purity: "99.623%", lab: "Janoshik", date: "2026-06-04", url: `${BASE}/research/coa/14438` },
      { purity: "99.623%", lab: "Janoshik", date: "2026-04-09", url: `${BASE}/research/coa/16749` },
      { purity: "99.526%", lab: "Janoshik", date: "2026-04-16", url: `${BASE}/research/coa/13535` },
      { purity: "99.494%", lab: "Janoshik", date: "2026-03-16", url: `${BASE}/research/coa/11925` },
      { purity: "99.485%", lab: "Janoshik", date: "2026-04-09", url: `${BASE}/research/coa/8192` },
      { purity: "99.464%", lab: "Janoshik", date: "2026-04-10", url: `${BASE}/research/coa/10220` },
      { purity: "99.363%", lab: "Janoshik", date: "2026-05-21", url: `${BASE}/research/coa/20265` },
      { purity: "99.024%", lab: "Janoshik", date: "2026-06-15", url: `${BASE}/research/coa/16753` },
    ],
  },
  semax: {
    method: "HPLC-MS", topPurity: "99.58%", topUrl: `${BASE}/research/coa/12961`,
    coaPageUrl: `${BASE}/coa/semax`,
    entries: [
      { purity: "99.58%",  lab: "Janoshik", date: "2026-04-22", url: `${BASE}/research/coa/12961` },
      { purity: "99.497%", lab: "Janoshik", date: "2026-04-21", url: `${BASE}/research/coa/12209` },
      { purity: "99.29%",  lab: "Janoshik", date: "2026-04-10", url: `${BASE}/research/coa/14195` },
      { purity: "99.159%", lab: "Janoshik", date: "2026-04-09", url: `${BASE}/research/coa/8141` },
      { purity: "99.154%", lab: "Janoshik", date: "2026-05-25", url: `${BASE}/research/coa/14577` },
      { purity: "99.074%", lab: "Janoshik", date: "2026-04-10", url: `${BASE}/research/coa/8514` },
      { purity: "99.019%", lab: "Janoshik", date: "2026-04-14", url: `${BASE}/research/coa/14162` },
      { purity: "99.015%", lab: "Janoshik", date: "2026-05-26", url: `${BASE}/research/coa/14820` },
    ],
  },
  selank: {
    method: "HPLC-MS", topPurity: "99.891%", topUrl: `${BASE}/research/coa/10211`,
    coaPageUrl: `${BASE}/coa/selank`,
    entries: [
      { purity: "99.891%", lab: "Janoshik", date: "2026-04-10", url: `${BASE}/research/coa/10211` },
      { purity: "99.882%", lab: "Janoshik", date: "2026-04-14", url: `${BASE}/research/coa/14166` },
      { purity: "99.877%", lab: "Janoshik", date: "2026-04-10", url: `${BASE}/research/coa/14196` },
      { purity: "99.84%",  lab: "Janoshik", date: "2026-04-22", url: `${BASE}/research/coa/12959` },
      { purity: "99.807%", lab: "Janoshik", date: "2026-04-15", url: `${BASE}/research/coa/20243` },
      { purity: "99.793%", lab: "Janoshik", date: "2026-03-31", url: `${BASE}/research/coa/10134` },
      { purity: "99.788%", lab: "Janoshik", date: "2026-03-17", url: `${BASE}/research/coa/10170` },
      { purity: "99.685%", lab: "Janoshik", date: "2026-04-21", url: `${BASE}/research/coa/12208` },
      { purity: "99.22%",  lab: "Janoshik", date: "2026-04-22", url: `${BASE}/research/coa/14202` },
      { purity: "99.026%", lab: "Janoshik", date: "2026-05-14", url: `${BASE}/research/coa/13238` },
    ],
  },
  "pt-141": {
    method: "HPLC-MS", topPurity: "99.985%", topUrl: `${BASE}/research/coa/12204`,
    coaPageUrl: `${BASE}/coa/pt-141`,
    entries: [
      { purity: "99.985%", lab: "Janoshik",  date: "2026-04-22", url: `${BASE}/research/coa/12204` },
      { purity: "99.923%", lab: "Janoshik",  date: "2026-04-09", url: `${BASE}/research/coa/16741` },
      { purity: "99.9%",   lab: "LabG",      date: "2026-06-01", url: `${BASE}/research/coa/14675` },
      { purity: "99.9%",   lab: "LabE",      date: "2026-05-06", url: `${BASE}/research/coa/13281` },
      { purity: "99.9%",   lab: "LabE",      date: "2026-05-06", url: `${BASE}/research/coa/13280` },
      { purity: "99.9%",   lab: "LabE",      date: "2026-04-28", url: `${BASE}/research/coa/12574` },
      { purity: "99.901%", lab: "Janoshik",  date: "2026-04-14", url: `${BASE}/research/coa/7671` },
      { purity: "99.896%", lab: "Janoshik",  date: "2026-04-20", url: `${BASE}/research/coa/13509` },
      { purity: "99.759%", lab: "Mandy Bio", date: "2026-06-11", url: `${BASE}/research/coa/15379` },
      { purity: "99.698%", lab: "Janoshik",  date: "2026-03-27", url: `${BASE}/research/coa/7417` },
    ],
  },
  "melanotan-ii": {
    method: "HPLC-MS", topPurity: "99.9%", topUrl: `${BASE}/research/coa/21900`,
    coaPageUrl: `${BASE}/coa/melanotan-ii`,
    entries: [
      { purity: "99.9%",   lab: "LabE",     date: "2026-06-12", url: `${BASE}/research/coa/21900` },
      { purity: "99.9%",   lab: "LabG",     date: "2026-05-08", url: `${BASE}/research/coa/13553` },
      { purity: "99.9%",   lab: "LabG",     date: "2026-05-08", url: `${BASE}/research/coa/13262` },
      { purity: "99.8%",   lab: "LabE",     date: "2026-06-15", url: `${BASE}/research/coa/21888` },
      { purity: "99.8%",   lab: "LabG",     date: "2026-05-25", url: `${BASE}/research/coa/21894` },
      { purity: "99.782%", lab: "Janoshik", date: "2026-06-01", url: `${BASE}/research/coa/20291` },
      { purity: "99.6%",   lab: "LabE",     date: "2026-06-04", url: `${BASE}/research/coa/21889` },
      { purity: "99.257%", lab: "Janoshik", date: "2026-06-15", url: `${BASE}/research/coa/16758` },
    ],
  },
};

function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function COAPage() {
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  const toggle = (id: string) =>
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <>
      {/* Header */}
      <section className="bg-[#111111] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-2 mb-3">
              <Certificate size={16} weight="fill" className="text-[#C5050C]" />
              <span className="text-xs font-semibold text-[#C5050C] uppercase tracking-widest">
                Quality Assurance
              </span>
            </div>
            <h1
              className="text-3xl lg:text-4xl font-bold text-white mb-4"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              Certificate of Analysis
            </h1>
            <p className="text-white/60 text-base max-w-[55ch] leading-relaxed">
              Every product independently verified by third-party labs. Click{" "}
              <strong className="text-white/80">View Best COA</strong> to open the
              highest-purity certificate, or expand to browse all available COAs sourced
              from{" "}
              <a
                href="https://titratelab.com/coa"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C5050C] hover:underline"
              >
                TitrateLab
              </a>
              .
            </p>
          </motion.div>
        </div>
      </section>

      {/* Quality standards */}
      <section className="bg-[#F6F6F6] border-b border-[#E0E0E0] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                icon: <Microscope size={22} weight="fill" className="text-[#C5050C]" />,
                title: "HPLC-MS / HPLC-UV Verification",
                desc: "High-performance liquid chromatography with mass spectrometry detects impurities at the molecular level.",
              },
              {
                icon: <Shield size={22} weight="fill" className="text-[#C5050C]" />,
                title: "Third-Party Independent Labs",
                desc: "All COAs sourced from Janoshik, LabE, LabG, and other ISO-certified independent laboratories via TitrateLab.",
              },
              {
                icon: <CheckCircle size={22} weight="fill" className="text-[#C5050C]" />,
                title: "Highest Purity Listed First",
                desc: "Each product displays its highest-verified COA by default. Expand the dropdown to see all available certificates.",
              },
            ].map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.06}>
                <div className="flex gap-4 bg-white border border-[#E0E0E0] rounded-xl p-5">
                  <div className="w-10 h-10 bg-[#C5050C]/8 rounded-lg flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h3
                      className="font-bold text-[#111111] text-sm mb-1"
                      style={{ fontFamily: "var(--font-outfit)" }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#666666] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Search */}
      <div className="bg-white border-b border-[#E0E0E0] py-4 sticky top-[64px] z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative max-w-sm">
            <MagnifyingGlass
              size={15}
              weight="bold"
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#888888]"
            />
            <input
              type="text"
              placeholder="Search products or categories..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border border-[#E0E0E0] rounded-lg text-sm text-[#111111] placeholder-[#AAAAAA] focus:outline-none focus:border-[#C5050C] focus:ring-1 focus:ring-[#C5050C]/20 transition-colors"
            />
          </div>
        </div>
      </div>

      {/* COA Table */}
      <section className="py-10 bg-[#F6F6F6] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#E0E0E0] rounded-xl overflow-hidden shadow-sm">
            {/* Table header */}
            <div className="hidden md:grid grid-cols-[2fr_1fr_1fr_auto] gap-4 px-6 py-3 bg-[#F6F6F6] border-b border-[#E0E0E0]">
              {["Product", "Category", "Best Purity", ""].map((h) => (
                <span key={h} className="text-xs font-bold text-[#888888] uppercase tracking-wide">
                  {h}
                </span>
              ))}
            </div>

            {/* Rows */}
            <div className="divide-y divide-[#F0F0F0]">
              {filtered.map((product, i) => {
                const coa = coaData[product.id];
                const isOpen = !!expanded[product.id];

                return (
                  <motion.div
                    key={product.id}
                    id={product.id}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.025 }}
                  >
                    {/* Main row */}
                    <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_auto] gap-3 md:gap-4 px-6 py-4 hover:bg-[#FAFAFA] transition-colors items-center">
                      {/* Product */}
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-[#C5050C]/8 rounded-lg flex items-center justify-center shrink-0">
                          <Flask size={14} weight="fill" className="text-[#C5050C]" />
                        </div>
                        <div>
                          <p className="font-semibold text-sm text-[#111111]">{product.name}</p>
                          <p className="text-xs text-[#888888]">{product.mechanism}</p>
                        </div>
                      </div>

                      <span className="text-xs text-[#555555] md:text-sm">
                        <span className="md:hidden font-medium text-[#888888]">Category: </span>
                        {product.category}
                      </span>

                      <div className="flex items-center gap-1.5">
                        <CheckCircle size={13} weight="fill" className="text-green-500 shrink-0" />
                        <span className="text-sm font-bold text-green-600">
                          {coa?.topPurity ?? "99%+"}
                        </span>
                        <span className="text-xs text-[#888888]">{coa?.method}</span>
                      </div>

                      {/* Action: split button */}
                      <div className="flex items-stretch rounded-lg overflow-hidden border border-[#C5050C]/40 w-fit">
                        <a
                          href={coa?.topUrl ?? "#"}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-xs font-semibold text-[#C5050C] hover:text-white hover:bg-[#C5050C] px-3 py-1.5 transition-all duration-150 whitespace-nowrap border-r border-[#C5050C]/30"
                        >
                          <ArrowSquareOut size={13} weight="bold" />
                          View Best COA
                        </a>
                        <button
                          onClick={() => toggle(product.id)}
                          aria-label="Show all COAs"
                          className={`flex items-center px-2 py-1.5 transition-all duration-150 ${
                            isOpen
                              ? "bg-[#C5050C] text-white"
                              : "text-[#C5050C] hover:bg-[#C5050C] hover:text-white"
                          }`}
                        >
                          <CaretDown
                            size={12}
                            weight="bold"
                            className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                          />
                        </button>
                      </div>
                    </div>

                    {/* Expanded COA list */}
                    <AnimatePresence initial={false}>
                      {isOpen && coa && (
                        <motion.div
                          key="dropdown"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="mx-6 mb-4 bg-[#F6F6F6] border border-[#E8E8E8] rounded-xl overflow-hidden">
                            {/* Dropdown header */}
                            <div className="hidden sm:grid grid-cols-[1fr_1fr_1fr_auto] gap-3 px-4 py-2 border-b border-[#E8E8E8] bg-[#EFEFEF]">
                              {["Purity", "Lab", "Test Date", ""].map((h) => (
                                <span key={h} className="text-[10px] font-bold text-[#999999] uppercase tracking-wider">
                                  {h}
                                </span>
                              ))}
                            </div>
                            {coa.entries.map((entry, idx) => (
                              <div
                                key={idx}
                                className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_1fr_auto] gap-2 sm:gap-3 px-4 py-2.5 border-b border-[#ECECEC] last:border-0 items-center hover:bg-white/60 transition-colors"
                              >
                                <div className="flex items-center gap-1.5">
                                  {entry.purity !== "—" ? (
                                    <>
                                      <CheckCircle size={11} weight="fill" className="text-green-500 shrink-0" />
                                      <span className="text-xs font-bold text-green-700">{entry.purity}</span>
                                      {idx === 0 && (
                                        <span className="ml-1 text-[9px] font-bold text-white bg-[#C5050C] px-1.5 py-0.5 rounded uppercase tracking-wide">
                                          Best
                                        </span>
                                      )}
                                    </>
                                  ) : (
                                    <span className="text-xs text-[#AAAAAA]">—</span>
                                  )}
                                </div>
                                <span className="text-xs text-[#555555] font-mono">{entry.lab}</span>
                                <span className="text-xs text-[#888888]">{entry.date}</span>
                                <a
                                  href={entry.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-1 text-[11px] font-semibold text-[#C5050C] hover:underline whitespace-nowrap"
                                >
                                  View COA <ArrowSquareOut size={10} weight="bold" />
                                </a>
                              </div>
                            ))}
                            <div className="px-4 py-2 bg-[#EFEFEF] border-t border-[#E8E8E8]">
                              <a
                                href={coa.coaPageUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1 text-[11px] text-[#888888] hover:text-[#C5050C] transition-colors"
                              >
                                View all certificates on TitrateLab
                                <ArrowSquareOut size={10} weight="bold" />
                              </a>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}

              {filtered.length === 0 && (
                <div className="py-16 text-center">
                  <Flask size={36} weight="thin" className="text-[#CCCCCC] mx-auto mb-3" />
                  <p className="text-[#888888] text-sm">No products found for your search.</p>
                </div>
              )}
            </div>
          </div>

          <p className="text-xs text-[#AAAAAA] mt-4">
            Showing {filtered.length} of {products.length} products. COA data sourced from{" "}
            <a
              href="https://titratelab.com/coa"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C5050C] underline"
            >
              TitrateLab
            </a>
            's independent third-party testing database.
          </p>
        </div>
      </section>

      {/* Notice */}
      <section className="py-8 bg-white border-t border-[#E0E0E0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F6F6F6] border border-[#E0E0E0] rounded-xl p-5">
            <p className="text-sm text-[#666666] leading-relaxed">
              <strong className="text-[#111111]">Certificate of Analysis Notice:</strong> COAs are
              provided for research verification purposes only. All certificates link to
              independent third-party lab results via TitrateLab. Purity results pertain to the
              specific batch indicated and do not constitute an endorsement of fitness for any
              therapeutic, human, or veterinary use. Wisconsin Peptides reserves the right to
              update batch records as new inventory is introduced. If you require a COA for a
              specific batch not listed, contact our research support team.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

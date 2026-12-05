import assert from "node:assert/strict";
import { test } from "node:test";
import { dateLabel, meetingHref, timeLabel } from "../src/event/format.ts";
import { actorHandle, profileHref } from "../src/profile/profile.ts";

test("federated actor links keep the full identity on the local route", () => {
  const actor = { preferredUsername: "alice", domain: "events.example", name: "Alice" };
  assert.equal(profileHref(actor), "/@alice%40events.example");
  assert.equal(actorHandle(actor), "@alice@events.example");
  assert.equal(profileHref({ ...actor, domain: null }), "/@alice");
});

test("meeting addresses only use web URL schemes", () => {
  assert.equal(meetingHref("https://meet.example.org/room"), "https://meet.example.org/room");
  assert.equal(meetingHref("http://meet.example.org/room"), "http://meet.example.org/room");
  assert.equal(meetingHref("javascript:alert(1)"), undefined);
});

test("event dates use the stated Paris time zone in winter and summer", () => {
  assert.equal(timeLabel("2026-11-19T18:00:00Z"), "19:00");
  assert.equal(timeLabel("2026-05-19T17:00:00Z"), "19:00");
  assert.equal(dateLabel("2026-11-19T23:30:00Z"), "Friday, 20 November 2026");
});

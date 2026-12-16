import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Subject: {{firstName}}, quick idea for {{company}} / {{pain}} at {{company}}? / A 15-min {{result}} plan
Hi {{firstName}} — saw {{signal: launch/new hire/post}} at {{company}}. Most {{role}} teams lose {{pain}} because {{cause}}.
We helped {{similarCompany}} get {{measurableResult}} in {{timeframe}} by {{mechanism}}, without {{commonObjection}}.
Worth a look? Reply "send" and I'll share a 3-step teardown for {{company}}, or grab 15 min here: {{calendarLink}}
— {{senderName}}, {{yourCompany}}
P.S. Not relevant? Reply "no" and I'll close the loop.
Follow-up (Day 3): {{firstName}}, floating this up — want the teardown, or should I send it to {{otherRole}}?
Rule: 1 signal, 1 pain, 1 proof, 1 ask. Under 75 words, no attachments, send Tue–Thu 8–10am local. Good signal: "your 12 new SDR roles" — never "hope you're well."`;

if ([...entry].length > 1000) {
  throw new Error(`entry is ${[...entry].length} characters, over the 1000 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);

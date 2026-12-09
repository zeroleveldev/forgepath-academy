const q = (id, title, mission, prompt, options, answer, code, milestone = null) => ({
  id,
  title,
  mission,
  quiz: { prompt, options, answer },
  code,
  milestone,
  xp: 40,
});

export const campaigns = [
  {
    id: 'python',
    name: 'Pyrewood',
    icon: '🐍',
    color: '#f3ad48',
    summary: 'Build steady programming instincts with readable Python.',
    quests: [
      q('py-signal', 'Signal Fires', 'Use values and names to make a tiny program say exactly what you intend.', 'Which name is clearest for the number of open orders?', ['x', 'order_count', 'thing'], 1, 'open_orders = 3\nprint(open_orders)'),
      q('py-shapes', 'Shapes in the Pack', 'Choose strings, numbers, booleans, lists, and dictionaries for the job at hand.', 'Which value is a Boolean?', ['"true"', 'True', '1'], 1, 'is_ready = True\nitems = ["rope", "lamp"]'),
      q('py-branches', 'Forked Trail', 'Guide a program down different paths with conditions that say what matters.', 'Which branch runs when a condition is false?', ['if', 'elif', 'else'], 2, 'if temperature < 0:\n    print("ice")\nelse:\n    print("water")'),
      q('py-loops', 'The Watchtower', 'Repeat useful work without copying yourself and stop when the work is done.', 'Which loop is best when visiting every item in a list?', ['for', 'if', 'try'], 0, 'for tool in ["map", "compass", "flask"]:\n    print(tool)'),
      q('py-functions', 'Crafting a Tool', 'Turn a repeatable idea into a named function with a clear input and output.', 'What keyword sends a value back from a function?', ['yield', 'return', 'print'], 1, 'def miles_to_steps(miles):\n    return miles * 2200'),
      q('py-files', 'Field Notes', 'Read and write small text files while letting Python close them safely.', 'Which mode creates or replaces a text file?', ['"r"', '"a"', '"w"'], 2, 'with open("notes.txt", "w", encoding="utf-8") as notes:\n    notes.write("Check the bridge\\n")'),
      q('py-errors', 'Storm Shelter', 'Expect ordinary failures and make an error path useful instead of mysterious.', 'Which block runs whether an exception happens or not?', ['finally', 'except', 'raise'], 0, 'try:\n    age = int(text)\nexcept ValueError:\n    age = 0'),
      q('py-objects', 'The Toolbelt', 'Model related data and behavior together when a plain dictionary starts to strain.', 'What is the usual first parameter of an instance method?', ['self', 'this', 'instance'], 0, 'class Lantern:\n    def __init__(self, fuel):\n        self.fuel = fuel'),
      q('py-tests', 'Proof Before Passage', 'Write a small automated check that states what correct behavior looks like.', 'A good test should mainly check:', ['an observable result', 'private variable names', 'how many lines exist'], 0, 'def test_total_adds_tax():\n    assert total(10, 0.1) == 11'),
      q('py-project', 'Ledger of Lanterns', 'Build a command-line inventory ledger that adds, saves, reads, and tests a small list of supplies.', 'Before adding a feature, what is the safest first move?', ['write a failing behavior check', 'rewrite every file', 'hide errors'], 0, 'def add_item(ledger, item):\n    ledger.append(item)\n    return ledger', { deliverable: 'Create a Python ledger that accepts a supply name, saves the list to a text file, and proves one behavior with an assertion or test.', evidence: [{ label: 'A named function owns a useful action', pattern: /def\s+\w+/ }, { label: 'The ledger uses a list or dictionary', pattern: /\[\]|\[.*\]|\{.*\}/s }, { label: 'The project writes or reads a local file', pattern: /open\s*\(/ }, { label: 'A check proves an observable result', pattern: /assert\s+/ }] }),
    ],
  },
  {
    id: 'shell',
    name: 'Shellridge',
    icon: '🪶',
    color: '#83d4b5',
    summary: 'Navigate and automate a Linux command line with calm, safe habits.',
    quests: [
      q('sh-place', 'Find Your Footing', 'Learn where a command is running and describe paths without guessing.', 'Which command prints the current working directory?', ['pwd', 'whoami', 'where'], 0, 'pwd\nls -la'),
      q('sh-files', 'Cabin Records', 'Create, copy, move, and remove practice files only after checking the target.', 'Which option asks before rm removes each file?', ['-f', '-i', '-r'], 1, 'mkdir -p practice/logs\nprintf "ready\\n" > practice/logs/status.txt'),
      q('sh-streams', 'River of Text', 'Send output through pipes and redirects to turn commands into a useful chain.', 'What does > do to a file?', ['append text', 'replace its contents', 'read from it'], 1, 'grep -i "warn" app.log | sort > warnings.txt'),
      q('sh-search', 'Trail Markers', 'Find files and lines with narrow searches before acting on a result.', 'Which tool searches text inside files?', ['grep', 'cd', 'touch'], 0, 'find . -name "*.log"\ngrep -n "ERROR" server.log'),
      q('sh-variables', 'Packed Supplies', 'Use variables and quotes so arguments with spaces stay intact.', 'Why quote "$path" in a command?', ['to preserve it as one argument', 'to make it faster', 'to hide it'], 0, 'report="weekly report.txt"\nprintf "%s\\n" "$report"'),
      q('sh-status', 'Message From the Gate', 'Inspect exit status and use short-circuit operators for dependable scripts.', 'What exit status usually means success?', ['0', '1', '-1'], 0, 'mkdir output && echo "created"\necho "$?"'),
      q('sh-functions', 'Reusable Rites', 'Make a focused shell function instead of repeating a risky command sequence.', 'Which syntax defines a Bash function?', ['name() { ...; }', 'def name():', 'function = name'], 0, 'archive() {\n  tar -czf "$1.tgz" "$1"\n}'),
      q('sh-arguments', 'Courier Route', 'Accept script arguments, validate them, and print a helpful usage message.', 'Which parameter holds a script’s first argument?', ['$0', '$1', '$#'], 1, 'if [ -z "$1" ]; then\n  echo "usage: ./greet.sh NAME"\n  exit 2\nfi'),
      q('sh-schedule', 'Dawn Bell', 'Recognize scheduled work and write scripts that log enough to be diagnosable.', 'Where is the standard crontab editor opened?', ['crontab -e', 'cron --open', 'schedule edit'], 0, 'date -Is >> "$HOME/backup.log"\n# Schedule only after testing the command directly.'),
      q('sh-project', 'Camp Steward', 'Build a guarded backup script that checks its target, records a timestamp, and creates a compressed archive.', 'What should happen before a destructive command?', ['inspect the expanded target', 'run it twice', 'suppress all output'], 0, 'set -eu\n[ -d "$1" ] || { echo "missing folder"; exit 2; }', { deliverable: 'Create a Bash script that validates a folder argument, logs the current time, and archives that folder without deleting its original.', evidence: [{ label: 'The script starts with a shell interpreter line', pattern: /^#!.*(?:bash|sh)/m }, { label: 'Failure stops the script instead of continuing', pattern: /set\s+-[a-z]*e/ }, { label: 'A folder argument is checked before use', pattern: /\[\s+-d\s+['"]?\$1/ }, { label: 'The project creates an archive', pattern: /\btar\b/ }] }),
    ],
  },
  {
    id: 'web',
    name: 'Wirehaven',
    icon: '⚡',
    color: '#7fb4ff',
    summary: 'Use JavaScript and web protocols to make dependable backend services.',
    quests: [
      q('js-values', 'Live Wires', 'Use const, let, values, and template strings without hiding your intent.', 'Which declaration cannot be reassigned?', ['let', 'var', 'const'], 2, 'const serviceName = "relay"\nconsole.log(`starting ${serviceName}`)'),
      q('js-functions', 'Small Engines', 'Write functions that receive data, return data, and avoid surprise side effects.', 'What does a function return without an explicit return?', ['undefined', 'null', 'false'], 0, 'const slugify = title => title.toLowerCase().replaceAll(" ", "-")'),
      q('js-collections', 'Parcel Sorting', 'Transform arrays and objects with methods chosen for the result you need.', 'Which array method creates a transformed array?', ['map', 'find', 'some'], 0, 'const lengths = names.map(name => name.length)'),
      q('js-async', 'Waiting Room', 'Handle slow work with promises and async/await while keeping errors visible.', 'What pauses inside an async function until a promise settles?', ['await', 'return', 'throw'], 0, 'const response = await fetch(url)\nif (!response.ok) throw new Error("request failed")'),
      q('web-http', 'Gatekeeper’s Rules', 'Read requests as method, path, headers, and body; answer with clear statuses.', 'Which status normally means a resource was created?', ['200', '201', '404'], 1, 'POST /notes HTTP/1.1\nContent-Type: application/json'),
      q('web-router', 'Road Signs', 'Route a request to one focused handler and keep business rules out of the transport layer.', 'What belongs in a route definition?', ['method and path', 'database password', 'browser CSS'], 0, 'app.get("/health", healthHandler)\napp.post("/notes", createNoteHandler)'),
      q('web-data', 'Archive Room', 'Model records, validate input at the boundary, and use parameterized database queries.', 'Why use query parameters?', ['they separate data from SQL code', 'they make SQL colorful', 'they avoid schemas'], 0, 'await db.query("SELECT * FROM notes WHERE id = $1", [id])'),
      q('web-auth', 'Trusted Tokens', 'Explain authentication versus authorization and avoid treating client input as proof.', 'Authentication answers:', ['who are you?', 'what is the page color?', 'how many rows exist?'], 0, 'const user = await verifySession(request.headers.authorization)'),
      q('web-observe', 'Listening Post', 'Log structured facts, expose a health endpoint, and return errors without leaking secrets.', 'A useful error response should include:', ['a safe message and request id', 'database credentials', 'a stack trace for everyone'], 0, 'logger.info({ requestId, path }, "request received")'),
      q('web-project', 'Town Noticeboard', 'Build a small JSON noticeboard API with routes, input validation, a persistence boundary, and a request-response test.', 'What is the best first API test?', ['one observable request-response contract', 'all possible internals', 'a production deployment'], 0, 'assert.equal(response.status, 201)\nassert.deepEqual(response.body.title, "Mend fence")', { deliverable: 'Create a JavaScript backend project that accepts one JSON notice, rejects invalid input, stores the valid value through a named boundary, and tests its created response.', evidence: [{ label: 'A route or request handler is defined', pattern: /(?:app\.(?:get|post|put|delete)|function\s+\w*(?:handler|route))/i }, { label: 'Async work is awaited or returned', pattern: /(?:async\s+|await\s+)/ }, { label: 'A response status is selected explicitly', pattern: /(?:status\s*\(|statusCode\s*=)/ }, { label: 'A test asserts a result', pattern: /assert\.|expect\s*\(/ }] }),
    ],
  },
  {
    id: 'network',
    name: 'Signal Coast',
    icon: '📡',
    color: '#cb93ff',
    summary: 'Trace how data travels from a process to another machine and back.',
    quests: [
      q('net-layers', 'Maps Within Maps', 'Use layers as a troubleshooting map rather than memorizing a stack diagram.', 'Which layer concept identifies a process on a host?', ['port', 'MAC address', 'fiber cable'], 0, 'application → transport → internet → link'),
      q('net-addresses', 'House and Door', 'Separate an IP address for a host from a port for a particular service.', 'Which pair can identify a TCP endpoint?', ['IP address and port', 'URL title and color', 'file name and size'], 0, '192.0.2.20:443'),
      q('net-dns', 'Names to Paths', 'Follow a domain lookup and understand that a name answer can be cached or changed.', 'DNS primarily maps:', ['names to records such as IP addresses', 'ports to files', 'cookies to passwords'], 0, 'dig example.com A\n# Compare the answer and its TTL.'),
      q('net-tcp', 'Three Knocks', 'Explain connection setup, ordering, retransmission, and why TCP is not magic.', 'TCP is designed to provide:', ['ordered reliable bytes', 'guaranteed message boundaries', 'encryption by itself'], 0, 'SYN → SYN-ACK → ACK'),
      q('net-udp', 'Swift Messengers', 'Choose datagrams deliberately when an application can handle loss or timing itself.', 'UDP does not provide:', ['built-in retransmission', 'ports', 'IP addressing'], 0, 'sendto(socket, packet, destination)'),
      q('net-packets', 'Parcel Labels', 'Read packet headers as evidence and distinguish payload from delivery metadata.', 'A router mainly forwards using:', ['destination IP address', 'HTTP status', 'database table'], 0, 'src=10.0.0.4 dst=198.51.100.8 protocol=TCP'),
      q('net-tls', 'Sealed Dispatch', 'Know what TLS protects, what certificate validation does, and what it cannot fix.', 'TLS primarily protects data:', ['in transit between endpoints', 'after a server is compromised', 'inside a paper notebook'], 0, 'https://service.example\n# Certificate validation binds the name to a public key.'),
      q('net-debug', 'Lantern Diagnostics', 'Use narrow observations—name lookup, route, port, and HTTP response—to isolate a failure.', 'What test comes before blaming an application handler?', ['can the name resolve and host be reached?', 'rewrite all code', 'clear every log'], 0, 'curl -v https://example.com\nss -ltn'),
      q('net-proxies', 'Middle Roads', 'Describe reverse proxies, load balancers, and CDNs without confusing their roles.', 'A reverse proxy normally sits:', ['in front of servers', 'inside a database row', 'only in a browser tab'], 0, 'client → proxy → application service'),
      q('net-project', 'Signal Field Guide', 'Build a small network diagnostic field guide or script for a service that works locally but fails remotely.', 'A good incident note starts with:', ['what was observed and where', 'a guess about the culprit', 'a promise that it is fixed'], 0, 'Observation: localhost succeeds; remote client times out.', { deliverable: 'Create a reproducible diagnostic checklist or script that observes DNS, reachability, listening ports, and one HTTP request before suggesting a fix.', evidence: [{ label: 'DNS lookup is part of the evidence', pattern: /\b(?:dig|nslookup|getaddrinfo)\b/i }, { label: 'An HTTP request is observed', pattern: /\b(?:curl|fetch|http)\b/i }, { label: 'A listening port or socket is inspected', pattern: /\b(?:ss|netstat|socket|port)\b/i }, { label: 'The first observation is recorded plainly', pattern: /\b(?:observation|observed|result)\b/i }] }),
    ],
  },
  {
    id: 'c',
    name: 'Ironvale',
    icon: '⚒️',
    color: '#ff8f85',
    summary: 'Learn C’s direct model of memory, data layout, compilation, and care.',
    quests: [
      q('c-build', 'First Spark', 'Compile a small C program with warnings enabled and treat warnings as useful clues.', 'Which compiler flag commonly enables many warnings?', ['-Wall', '-run', '-fast'], 0, 'cc -Wall -Wextra -std=c17 hello.c -o hello'),
      q('c-types', 'Measured Materials', 'Choose numeric and character types deliberately and check assumptions at boundaries.', 'Which type is used for a single character?', ['char', 'string', 'word'], 0, 'char initial = \'S\';\nint count = 42;'),
      q('c-functions', 'Clear Contracts', 'Declare functions with useful parameter and return types so callers know the agreement.', 'A function prototype tells the compiler:', ['the function interface', 'the final program output', 'the CPU temperature'], 0, 'int clamp(int value, int low, int high);'),
      q('c-arrays', 'Rows of Crates', 'Work with arrays using explicit lengths because an array parameter loses size information.', 'What is valid for an array index of length n?', ['0 through n - 1', '1 through n', '0 through n'], 0, 'for (size_t i = 0; i < count; i++) {\n  sum += values[i];\n}'),
      q('c-pointers', 'Address Marks', 'Use pointers to refer to existing data and dereference only valid, initialized addresses.', 'What does &value produce?', ['the address of value', 'the value doubled', 'a heap allocation'], 0, 'int score = 7;\nint *score_ptr = &score;'),
      q('c-memory', 'Borrowed Space', 'Allocate dynamic memory deliberately, check the result, then release every successful allocation.', 'Which function releases malloc memory?', ['free', 'delete', 'release'], 0, 'int *values = malloc(count * sizeof *values);\nif (values == NULL) return 1;\nfree(values);'),
      q('c-strings', 'Text Without Rails', 'Handle null-terminated byte arrays with bounds-aware operations and explicit capacity.', 'What terminates a C string?', ['a zero byte', 'a newline always', 'a semicolon'], 0, 'char label[16] = "lantern";\nprintf("%s\\n", label);'),
      q('c-structs', 'Joined Pieces', 'Group related fields in a struct and pass pointers when a function should modify one.', 'Which operator accesses a field through a pointer?', ['->', '.', '::'], 0, 'struct Point { int x; int y; };\npoint->x = 4;'),
      q('c-debug', 'Cold Forge', 'Use a debugger and sanitizers to locate undefined behavior rather than guessing at memory bugs.', 'Which tool category can catch memory misuse at runtime?', ['sanitizer', 'formatter', 'archiver'], 0, 'cc -fsanitize=address -g map.c -o map'),
      q('c-project', 'Reliable Counter', 'Build a small C command-line counter with bounds checks, dynamic storage, a struct, and a documented build command.', 'What must a C program do with every successful malloc?', ['eventually free it', 'ignore it', 'cast it to char'], 0, 'int main(void) {\n  return run_counter();\n}', { deliverable: 'Create a C program that stores counted values in dynamically allocated memory, checks allocation success, uses a struct for related state, and releases memory before exit.', evidence: [{ label: 'A struct models related program state', pattern: /\bstruct\s+\w+/ }, { label: 'Dynamic memory is allocated', pattern: /\bmalloc\s*\(/ }, { label: 'Allocation failure is handled', pattern: /(?:==\s*NULL|!\s*\w+\s*\)|if\s*\([^)]*NULL)/ }, { label: 'Allocated memory is released', pattern: /\bfree\s*\(/ }] }),
    ],
  },
];

export const orderedQuestIds = campaigns.flatMap((campaign) => campaign.quests.map((quest) => quest.id));

export const defaultProgress = () => ({ completed: [], xp: 0, lastQuest: null });

export const completeQuest = (progress, questId) => {
  if (!orderedQuestIds.includes(questId) || progress.completed.includes(questId)) return progress;
  return {
    ...progress,
    completed: [...progress.completed, questId],
    xp: progress.xp + 40,
    lastQuest: questId,
  };
};

export const calculateLevel = (xp) => Math.min(8, Math.floor(xp / 250) + 1);

export const nextQuest = (progress) => orderedQuestIds.find((id) => !progress.completed.includes(id)) ?? null;

export const findQuest = (id) => campaigns
  .flatMap((campaign) => campaign.quests.map((quest) => ({ ...quest, campaign })))
  .find((quest) => quest.id === id);

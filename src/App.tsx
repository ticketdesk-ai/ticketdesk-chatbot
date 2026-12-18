import { ChatWidget } from './ChatWidget';

// Local demo page. Pass your own chatbot with ?id=d-xxxxxx_s-xxxxxxxx.
// `npm run dev` connects to a local API on :8787 (see src/lib/config.ts).
const DEFAULT_ID = 'd-lhi6r7o1v4_s-whyuxd8bgp';
const ticketdeskId =
  new URLSearchParams(window.location.search).get('id') || DEFAULT_ID;

const embedCode = `<script>
  window.TICKETDESK_ID = 'd-xxxxxx_s-xxxxxxxx';
</script>
<script src="https://ticketdesk.ai/ticketdesk-chatbot.min.js" defer></script>`;

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold text-center text-gray-800">
          Ticketdesk Chatbot Test Page
        </h1>
        <p className="text-center text-gray-600">
          The chatbot appears in the corner set in your chatbot settings
          (bottom right by default). Chatbot: <code>{ticketdeskId}</code>
        </p>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-700">
            Setup instructions
          </h2>
          <ol className="list-decimal list-inside bg-white border border-gray-200 rounded-xl p-6 space-y-2 shadow-sm">
            <li>
              Log in to your{' '}
              <a
                className="font-medium text-blue-600"
                href="https://app.ticketdesk.ai/settings/chatbots"
                target="_blank"
                rel="noreferrer"
              >
                Ticketdesk AI
              </a>{' '}
              account.
            </li>
            <li>Open Settings &gt; Chatbots and create a chatbot.</li>
            <li>
              Copy the <span className="font-medium">Ticketdesk ID</span> from
              the embed code. It looks like{' '}
              <code className="bg-gray-200 px-1 py-0.5 rounded">
                d-xxxxxx_s-xxxxxxxx
              </code>
              .
            </li>
            <li>Paste the embed code before &lt;/body&gt; on your site:</li>
          </ol>

          <pre className="bg-gray-900 text-green-300 p-4 rounded-lg overflow-x-auto text-sm">
            <code>{embedCode}</code>
          </pre>
        </div>
      </div>

      <ChatWidget ticketdeskId={ticketdeskId} />
    </div>
  );
}

export default App;

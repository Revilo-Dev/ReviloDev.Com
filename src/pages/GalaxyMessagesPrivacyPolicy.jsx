import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import PrivacyPolicyLayout from './PrivacyPolicyLayout.jsx';

const sections = [
  {
    "id": "introduction",
    "title": "1. Introduction",
    "body": "Galaxy Messages, developed by Revilo Dev, is an independent Android messaging application designed to provide a modern One UI-inspired messaging experience, with rich communication features, conversation organisation and extensive personalisation options.\n\nWe respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how Galaxy Messages accesses, processes, stores and shares information when you use the application."
  },
  {
    "id": "information-we-access",
    "title": "2. Information we access",
    "body": "To provide its core functionality, Galaxy Messages may access and process the following information:\n\n### Messaging data\n\n- SMS, MMS and RCS message contents.\n- Conversation history.\n- Sender and recipient phone numbers.\n- Message timestamps.\n- Message delivery and read receipts.\n- Group conversation information.\n- Images, videos, audio and other message attachments.\n\nThis information is used to display, synchronise, send, receive and organise your conversations.\n\n### Contact information\n\nWith your permission, Galaxy Messages may access contacts stored on your device, including names, telephone numbers and contact photographs.\n\nContact information is used to identify conversation participants and assist with selecting message recipients.\n\n### Authentication and connection data\n\nWhen connecting to a supported messaging provider, the application may process authentication information, pairing credentials, session tokens and connection identifiers necessary to establish and maintain an authorised connection.\n\n### Application preferences\n\nGalaxy Messages stores preferences associated with your experience, including:\n\n- Theme and appearance settings.\n- Custom conversation categories.\n- Pinned conversations.\n- Notification preferences.\n- Conversation backgrounds.\n- Message drafts.\n- Other personalisation settings."
  },
  {
    "id": "how-we-use-your-information",
    "title": "3. How we use your information",
    "body": "Information accessed by Galaxy Messages is used to:\n\n- Provide messaging functionality.\n- Synchronise conversations with connected messaging providers.\n- Send and receive messages.\n- Display contact information.\n- Organise and search conversations.\n- Provide message notifications.\n- Maintain connection and authentication sessions.\n- Save application preferences.\n- Maintain application security and reliability.\n\nWe do not use private message contents or contact information for advertising, marketing, profiling or artificial intelligence training."
  },
  {
    "id": "local-data-storage",
    "title": "4. Local data storage",
    "body": "Galaxy Messages is designed to operate primarily using local, on-device storage.\n\nConversation history, contacts, message drafts, personalisation settings and other cached information are stored within the application's private storage on your device.\n\nRevilo Dev does not operate a central messaging server that stores copies of your private conversations.\n\nInformation may be transmitted to your connected messaging provider when necessary to deliver messaging functionality."
  },
  {
    "id": "rcs-and-google-messages-integration",
    "title": "5. RCS and Google Messages integration",
    "body": "Galaxy Messages may provide RCS, SMS and MMS functionality through an authorised connection to Google Messages.\n\nWhen you connect Google Messages, information necessary to send, receive and synchronise messages is exchanged with the relevant Google messaging services.\n\nThis may include:\n\n- Message contents.\n- Sender and recipient information.\n- Conversation identifiers.\n- Media attachments.\n- Delivery information.\n- Authentication and session information.\n- Technical connection information.\n\nGoogle's processing of this information is governed by its own privacy policies and terms of service.\n\nGoogle Privacy Policy:\nhttps://policies.google.com/privacy\n\nYour mobile network operator may also process messaging information as necessary to provide communication services.\n\nGalaxy Messages is an independent application and is not affiliated with, endorsed by or operated by Google or Samsung."
  },
  {
    "id": "application-permissions",
    "title": "6. Application permissions",
    "body": "Depending on your Android version and the features you use, Galaxy Messages may request the following permissions:\n\n| Permission | Purpose |\n|---|---|\n| Internet access | Establish connections and synchronise messages with supported messaging providers. |\n| Contacts | Display contact names and assist with recipient selection. |\n| Notifications | Display incoming message notifications and connection information. |\n| Photos and media | Select and share media attachments. |\n| Camera | Capture photographs or scan pairing codes. |\n| Microphone | Record voice messages when supported. |\n| Background execution | Maintain messaging connectivity and perform synchronisation. |\n\nPermissions are requested when necessary for the corresponding functionality.\n\nYou can manage or revoke application permissions through your Android device settings. Certain features may become unavailable when their required permissions are revoked."
  },
  {
    "id": "data-sharing-and-third-party-services",
    "title": "7. Data sharing and third-party services",
    "body": "Revilo Dev does not sell, rent or trade your personal information.\n\nGalaxy Messages does not share personal information with advertising networks, data brokers or marketing services.\n\nInformation may be transmitted to:\n\n- Google Messages and associated Google messaging services.\n- Mobile network operators, where required to deliver messages.\n- Intended message recipients.\n- Other messaging providers that you explicitly choose to connect.\n\nSuch transmissions are limited to those necessary to provide the functionality requested by the user.\n\nGalaxy Messages may incorporate third-party open-source libraries to provide application functionality. These libraries are subject to their respective licences."
  },
  {
    "id": "advertising-analytics-and-tracking",
    "title": "8. Advertising, analytics and tracking",
    "body": "Galaxy Messages does not contain third-party advertising, advertising trackers or behavioural analytics services.\n\nWe do not collect advertising identifiers, track your browsing activity or build advertising profiles based on your communications."
  },
  {
    "id": "data-security",
    "title": "9. Data security",
    "body": "We take reasonable technical measures to protect information processed by Galaxy Messages, including:\n\n- Android application sandboxing and private storage.\n- Secure storage of sensitive authentication credentials.\n- Encrypted network connections where supported.\n- Restricted access to application data.\n- User-authorised messaging provider connections.\n- Minimising access to unnecessary device permissions.\n\nGalaxy Messages relies on the underlying messaging provider for network-level message security and encryption.\n\nThe availability of end-to-end encryption depends on the messaging provider, conversation type and messaging transport. Galaxy Messages does not independently guarantee end-to-end encryption for every conversation.\n\nNo electronic storage or communication system can guarantee absolute security."
  },
  {
    "id": "data-retention",
    "title": "10. Data retention",
    "body": "Information stored locally by Galaxy Messages is retained for as long as necessary to provide application functionality or until you choose to remove it.\n\nCached conversation history, message drafts, preferences and authentication information may remain on your device while the application is installed.\n\nRevilo Dev does not maintain a central database of your private conversations.\n\nInformation retained by Google, your mobile network operator or another messaging provider is subject to that provider's own retention policies."
  },
  {
    "id": "data-deletion-and-user-control",
    "title": "11. Data deletion and user control",
    "body": "You retain control over information stored by Galaxy Messages.\n\nYou may remove locally stored application information by:\n\n- Using available data deletion options within the application.\n- Disconnecting your messaging provider.\n- Clearing application storage through Android settings.\n- Uninstalling Galaxy Messages.\n\nTo remove an authorised Google Messages connection, you may also unpair the connected session through Google Messages.\n\nDeleting locally stored information from Galaxy Messages does not necessarily delete messages from Google Messages, your messaging provider or recipients' devices.\n\nGalaxy Messages does not require the creation of a separate Revilo Dev user account.\n\nFor assistance with data deletion or privacy-related requests, please contact us using the details provided below."
  },
  {
    "id": "children-s-privacy",
    "title": "12. Children's privacy",
    "body": "Galaxy Messages is a general-purpose messaging application and is not specifically directed towards children under the age of 13.\n\nWe do not knowingly collect personal information from children through developer-operated servers.\n\nWhere required by applicable law, children should use the application with permission from their parent or legal guardian."
  },
  {
    "id": "your-privacy-rights",
    "title": "13. Your privacy rights",
    "body": "Depending on your country of residence and applicable legislation, you may have the right to:\n\n- Access your personal information.\n- Correct inaccurate information.\n- Request deletion of your personal information.\n- Restrict or object to certain processing activities.\n- Withdraw consent where processing relies on consent.\n\nMost information processed by Galaxy Messages is stored locally and can be managed directly on your device.\n\nYou may contact Revilo Dev for assistance with exercising your applicable privacy rights."
  },
  {
    "id": "changes-to-this-privacy-policy",
    "title": "14. Changes to this Privacy Policy",
    "body": "We may update this Privacy Policy from time to time to reflect changes to the application, its functionality, applicable legislation or data handling practices.\n\nThe updated policy will be made available through the application's privacy policy page, with a revised effective date.\n\nWhere required, significant changes will be communicated to users."
  },
  {
    "id": "contact-us",
    "title": "15. Contact us",
    "body": "If you have questions, concerns or requests relating to this Privacy Policy or the handling of your personal information, please contact:\n\n**Developer:** Revilo Dev  \n**Email:** [revilo2.dev@gmail.com](mailto:revilo2.dev@gmail.com)  \n**Website:** https://github.com/Revilo-Dev"
  }
];

export default function GalaxyMessagesPrivacyPolicy() {
  return (
    <PrivacyPolicyLayout app="Galaxy Messages" icon="/assets/message-bg.png"
      summary="How Galaxy Messages handles messaging data, permissions, and local storage."
      date="Effective date: 1 December 2026" sections={sections}>
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{"**Effective date:** 1 December 2026  \n**Developer:** Revilo Dev  \n**Application:** Galaxy Messages"}</ReactMarkdown>
      {sections.map(({ id, title, body }) => (
        <section id={id} key={id}>
          <h2 className="text-primary text-2xl font-bold mb-3">{title}</h2>
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{body}</ReactMarkdown>
        </section>
      ))}
    </PrivacyPolicyLayout>
  );
}

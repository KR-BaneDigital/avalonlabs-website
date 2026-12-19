import type { Post } from "@/lib/blog";

export const post: Post = {
  category: "Marketing",
  coverAlt:
    "Several strands of light in different colors run toward one point. Only some of them reach it.",
  description:
    "Leads and calls are not patients. Here is a simple way to trace each new patient back to the listing, ad or referral that brought them in.",
  intro: (
    <>
      <p>
        The monthly marketing report arrives. Traffic is up. Calls are up. The
        agency is pleased. Then you look at next week’s schedule, and it looks
        the way it did in the spring.
      </p>
      <p>
        Both can be true, because the report and the schedule are counting
        different things. This article shows how to connect them, so you can say
        which listing, ad or referral source brings patients who come in, and
        which only looks busy.
      </p>
    </>
  ),
  keyPoints: [
    "Marketing reports usually count attention or inquiries. Your practice runs on attended visits.",
    "To connect the two, capture the source at the first contact and keep it with the patient’s request.",
    "You can start with a spreadsheet, tagged links and a separate phone number for each listing or ad.",
    "Keep patient details out of advertising platforms unless your counsel has approved it.",
  ],
  nexus: (
    <>
      <p>
        Avalon Nexus is being built to keep the source with the patient’s
        request from the first contact to the attended visit, so the report
        counts patients seen instead of inquiries. Google Ads reporting is in
        development, and Meta ads reporting is planned.
      </p>
      <p>
        Avalon Labs also offers{" "}
        <a href="/services">marketing judged by the patients it brings in</a>.
        Nexus is coming soon: <a href="/waitlist">join the waitlist</a> to hear
        when early access opens.
      </p>
    </>
  ),
  published: "2026-12-02",
  sections: [
    {
      content: (
        <>
          <ul>
            <li>
              <strong>Attention.</strong> Ad views and website visits. It tells
              you people saw something.
            </li>
            <li>
              <strong>Inquiries.</strong> Calls, forms and booking requests. It
              tells you people raised a hand.
            </li>
            <li>
              <strong>Patients.</strong> First visits that were scheduled and
              attended. It tells you the marketing worked.
            </li>
          </ul>
          <p>
            Most reports stop at the first or second, because those numbers live
            inside the ad platform or the website. The third lives in your
            schedule, and somebody has to carry the thread across.
          </p>
        </>
      ),
      id: "three-things-to-count",
      title: "Three things a report can count",
    },
    {
      content: (
        <>
          <p>It takes two things.</p>
          <p>
            <strong>The source, captured at the first contact.</strong> When a
            new patient calls or sends a request, something has to note where
            they came from: which listing, which campaign, which referring
            office. If it is not captured in that moment, it is almost
            impossible to rebuild later.
          </p>
          <p>
            <strong>A record that follows the person.</strong> The inquiry, the
            scheduled visit and the attended visit need to be one row, not three
            entries in three systems. Otherwise you can count how many of each
            you had, but not which inquiry became which visit.
          </p>
        </>
      ),
      id: "connect-an-ad-to-a-visit",
      title: "What it takes to connect an ad to a visit",
    },
    {
      content: (
        <>
          <h3>Tag your links</h3>
          <p>
            Every link you control can carry a short tag that names its source:
            your ads, the website button on your Google Business Profile, your
            emails, your social profiles. These tags are called UTM parameters.
            When someone arrives through a tagged link and sends a request, the
            tag can be saved with it. Your agency or web developer can set this
            up.
          </p>
          <h3>Use a separate phone number for each source</h3>
          <p>
            A tracking number forwards to your main line, so nothing changes for
            your staff, but the call log shows which listing or ad made the
            phone ring. Keep your main number wherever existing patients already
            know it.
          </p>
          <h3>Ask, and write it down</h3>
          <p>
            Referrals and word of mouth carry no tag. Asking “who can we thank
            for sending you?” at the first contact is still the only way to see
            them. Record the answer in the same place every time.
          </p>
          <h3>Keep one sheet for a month</h3>
          <p>
            One row for each new-patient inquiry: the date, the source, how they
            reached you, whether a visit was scheduled and whether it was
            attended. It is tedious, and it answers the question no dashboard
            will.
          </p>
        </>
      ),
      id: "start-with-what-you-have",
      title: "Start with what you already have",
    },
    {
      content: (
        <>
          <p>
            For each source, divide what you spent by the number of attended
            first visits. That is your cost for each new patient seen, and it is
            the number to compare sources by.
          </p>
          <p>
            Expect surprises. A source that produces many inquiries and few
            visits is often reaching the wrong people: the wrong insurance, the
            wrong service, or too far away. A quiet source, such as referrals
            from one nearby office, may send only a few people who nearly all
            come in. Inquiry counts hide both patterns.
          </p>
        </>
      ),
      id: "read-the-result",
      title: "Read the result",
    },
    {
      content: (
        <>
          <p>
            Everything above happens inside your own records. That is different
            from sending information about visits back to an advertising
            platform so its systems can look for more people like your patients.
            Ad platforms encourage it, and for a medical practice it raises real
            privacy questions.
          </p>
          <p>
            Do not let anyone switch it on by default. Ask your counsel first,
            and get the answer in writing.
          </p>
        </>
      ),
      id: "keep-patient-details-out",
      title: "Keep patient details out of ad platforms",
    },
    {
      content: (
        <>
          <ol>
            <li>
              Do you report scheduled and attended new-patient visits, or only
              leads?
            </li>
            <li>How do you know which source a phone call came from?</li>
            <li>What happens to an inquiry that arrives after we close?</li>
            <li>
              Who owns the ad accounts and the data in them? It should be the
              practice.
            </li>
            <li>
              Are you sending any information about our patients to an
              advertising platform?
            </li>
          </ol>
          <p>
            Good agencies welcome these questions. The answers tell you whether
            you are paying for attention or for patients.
          </p>
        </>
      ),
      id: "questions-for-your-agency",
      title: "Five questions for your agency",
    },
  ],
  seoTitle: "Which Marketing Brings Patients In? How to Tell",
  slug: "which-marketing-brings-patients-in",
  title: "How to tell which marketing actually brings patients in",
};

import { PostLink } from "@/components/blog/post-link";
import type { Article } from "@/lib/blog";

export const post: Article = {
  category: "Getting found",
  coverAlt:
    "Strands of light run from several small pages into one panel of text lines, where a single line is lit.",
  description:
    "One small file tells Google and the AI assistants whether they may read your website. Here is how to read yours in two minutes and what to decide.",
  intro: (
    <>
      <p>
        Your website has a small text file called robots.txt. It tells each
        crawler, the program a search engine or AI assistant sends to fetch your
        pages, what it may read. If that file turns a search crawler away, the
        service behind it has much less to show a patient about your practice.
      </p>
      <p>
        You can read your own file in two minutes without any technical skill.
        This article shows how, names the crawlers that matter for a practice,
        and separates the two decisions that often get mixed together: being
        found in search, and being used to train AI models.
      </p>
    </>
  ),
  keyPoints: [
    "robots.txt tells crawlers what they may read. It is a request, not a lock, and it hides nothing private.",
    "Search crawlers and training crawlers are separate. Blocking one kind does not block the other.",
    "To be found, a practice lets in Googlebot, OAI-SearchBot, Claude-SearchBot and PerplexityBot.",
    "Whether to allow the training crawlers, GPTBot, ClaudeBot and Google-Extended, is your choice. Google says Google-Extended has no effect on Search.",
    "A firewall or host setting can block crawlers even when the file lets them in. Ask about both.",
  ],
  nexus: (
    <>
      <p>
        Being readable by search engines and assistants gets a patient as far as
        your website. Avalon Nexus is built for the next step: letting that
        patient take an open time on the spot, with your staff confirming it.
      </p>
      <p>
        Nexus is coming soon. See{" "}
        <a href="/nexus">what a patient sees when they book</a>, or{" "}
        <a href="/waitlist">join the waitlist</a>.
      </p>
    </>
  ),
  questions: [
    {
      answer:
        "OpenAI describes them as separate crawlers with separate jobs. GPTBot gathers content that may be used to train its models. OAI-SearchBot is the one that lets a site appear in ChatGPT’s search answers. A site can turn GPTBot away and still allow OAI-SearchBot, so check which of the two your file names.",
      question: "Will blocking GPTBot remove our practice from ChatGPT search?",
    },
    {
      answer:
        "Google says no. Google-Extended controls whether your content is used to train and ground some of Google’s other AI products, such as the Gemini app. Google states that it is not a ranking signal and does not affect whether a site is included in Search. Googlebot is the crawler that matters for Search.",
      question: "Does blocking Google-Extended hurt our Google ranking?",
    },
    {
      answer:
        "No. Google says robots.txt is not a way to keep a page out of its results, and that a blocked page can still be listed if other sites link to it. Some crawlers ignore the file altogether. A page that must stay private needs a password, and patient information does not belong on a public website at all.",
      question: "Can robots.txt keep a page private?",
    },
    {
      answer:
        "Type your website’s address into a browser and add /robots.txt to the end. The file is plain text. Look for the lines that begin with User-agent and Disallow. A Disallow line with only a slash after it, under a User-agent line with a star, asks every crawler to stay out of the whole site.",
      question: "How do we check what our robots.txt says?",
    },
  ],
  sections: [
    {
      content: (
        <>
          <p>
            Google’s own description is short: a robots.txt file tells search
            engine crawlers which addresses on your site they can access. Google
            adds that its main use is managing how much crawlers ask of your
            server.
          </p>
          <p>Three limits matter more than the file’s rules.</p>
          <ul>
            <li>
              <strong>It is not a lock.</strong> Google says the file is not a
              way to keep a page out of its results. A blocked page can still be
              listed, without a description, if other sites link to it.
            </li>
            <li>
              <strong>Not every crawler obeys it.</strong> Google notes that
              reputable crawlers follow the file and others may not.
            </li>
            <li>
              <strong>It hides nothing.</strong> Anyone can read the file,
              including the addresses it names.
            </li>
          </ul>
          <p>
            So the file is for one thing: telling well-behaved crawlers where
            they are welcome. Anything private needs a password, and patient
            information does not belong on a public website at all.
          </p>
        </>
      ),
      id: "what-it-is",
      title: "What the file is, and what it is not",
    },
    {
      content: (
        <>
          <p>
            The companies behind the assistants each run more than one crawler,
            and they publish what each is for. Two kinds matter here. A search
            crawler collects pages so the service can show and link to them when
            a person asks a question. A training crawler collects pages that may
            be used to build future AI models.
          </p>
          <div className="blog-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">Name in the file</th>
                  <th scope="col">Kind</th>
                  <th scope="col">What its owner says</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Googlebot</th>
                  <td data-label="Kind">Search</td>
                  <td data-label="What its owner says">
                    Google: rules for it affect Google Search and all of its
                    features.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Google-Extended</th>
                  <td data-label="Kind">Training</td>
                  <td data-label="What its owner says">
                    Google: limits use of your content to train and ground other
                    AI products, such as the Gemini app. Not a ranking signal,
                    and no effect on inclusion in Search.
                  </td>
                </tr>
                <tr>
                  <th scope="row">OAI-SearchBot</th>
                  <td data-label="Kind">Search</td>
                  <td data-label="What its owner says">
                    OpenAI: sites that opt out will not be shown in ChatGPT
                    search answers.
                  </td>
                </tr>
                <tr>
                  <th scope="row">GPTBot</th>
                  <td data-label="Kind">Training</td>
                  <td data-label="What its owner says">
                    OpenAI: disallowing it signals that your content should not
                    be used to train its models.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Claude-SearchBot</th>
                  <td data-label="Kind">Search</td>
                  <td data-label="What its owner says">
                    Anthropic: blocking it may reduce how visible and how
                    accurate your site is in search results for Claude users.
                  </td>
                </tr>
                <tr>
                  <th scope="row">ClaudeBot</th>
                  <td data-label="Kind">Training</td>
                  <td data-label="What its owner says">
                    Anthropic: blocking it signals that your future content
                    should be left out of training data.
                  </td>
                </tr>
                <tr>
                  <th scope="row">PerplexityBot</th>
                  <td data-label="Kind">Search</td>
                  <td data-label="What its owner says">
                    Perplexity: it exists to show and link websites in
                    Perplexity’s search results, and is not used to gather
                    content for AI models.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            A third kind visits a single page because a person asked about it:
            ChatGPT-User, Claude-User and Perplexity-User. OpenAI and Perplexity
            both say robots.txt rules may not apply to these visits, because a
            person started them.
          </p>
        </>
      ),
      id: "two-kinds",
      title: "Search crawlers and training crawlers",
    },
    {
      content: (
        <>
          <p>
            In a browser, type your website’s address and add /robots.txt to the
            end. You will see a few lines of plain text. Each group starts with
            a User-agent line naming a crawler, or a star for all of them.
          </p>
          <div className="blog-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">What you see</th>
                  <th scope="col">What it means</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">
                    User-agent: *<br />
                    Disallow:
                  </th>
                  <td data-label="What it means">
                    Nothing is off limits. Every crawler may read the site.
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    User-agent: *<br />
                    Disallow: /
                  </th>
                  <td data-label="What it means">
                    Every crawler is asked to stay out of the whole site. On a
                    practice website this is usually a leftover from when the
                    site was being built.
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    User-agent: GPTBot
                    <br />
                    Disallow: /
                  </th>
                  <td data-label="What it means">
                    Only the named crawler is turned away. The others are not
                    affected.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Disallow: /admin/</th>
                  <td data-label="What it means">
                    One folder is off limits. That is normal for a sign-in area.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            The file is half of the answer. Many websites sit behind a firewall
            or a host setting that blocks automated visitors whatever the file
            says. You cannot see that from a browser, so it goes on the list of
            questions below.
          </p>
        </>
      ),
      id: "read-your-file",
      title: "Read your own file in two minutes",
    },
    {
      content: (
        <>
          <p>There are two decisions, and they are separate.</p>
          <ul>
            <li>
              <strong>Search crawlers.</strong> A practice wants to be found.
              Unless you have a reason of your own, let in Googlebot,
              OAI-SearchBot, Claude-SearchBot and PerplexityBot.
            </li>
            <li>
              <strong>Training crawlers.</strong> This is a choice about how
              your words are used, and the practice owner should make it. The
              companies treat it as a separate setting from search.
            </li>
          </ul>
          <p>Then send whoever looks after your website this message.</p>
          <blockquote>
            <p>
              “Please send me our current robots.txt and tell me three things.
              One: does the file, our firewall or our host block Googlebot,
              OAI-SearchBot, Claude-SearchBot or PerplexityBot? Two: does
              anything block GPTBot, ClaudeBot or Google-Extended, and who
              decided that? Three: has anyone changed the settings for AI
              features in our Google Search Console?”
            </p>
          </blockquote>
          <p>
            Write down the answers and the date. OpenAI and Perplexity both say
            a change to the file can take about a day to show. Once the crawlers
            are in, what they find is the next question:{" "}
            <PostLink to="what-ai-assistants-read-about-your-practice">
              what AI assistants read about your practice
            </PostLink>
            .
          </p>
        </>
      ),
      id: "what-to-decide",
      title: "What to decide, and what to ask your web person",
    },
  ],
  seoTitle: "Robots.txt and AI Crawlers for a Practice Website",
  slug: "robots-txt-ai-crawlers-practice-website",
  sources: [
    {
      href: "https://developers.google.com/search/docs/crawling-indexing/robots/intro",
      label: "Google: Introduction to robots.txt",
    },
    {
      href: "https://developers.google.com/search/docs/fundamentals/gen-ai-controls",
      label:
        "Google: Control how your content is used for generative AI at Google",
    },
    {
      href: "https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers",
      label: "Google: its common crawlers and their names",
    },
    {
      href: "https://developers.openai.com/api/docs/bots",
      label: "OpenAI: its crawlers and what each one is for",
    },
    {
      href: "https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler",
      label: "Anthropic: its crawlers and how site owners can block them",
    },
    {
      href: "https://docs.perplexity.ai/docs/resources/perplexity-crawlers",
      label: "Perplexity: its crawlers and what each one is for",
    },
  ],
  title: "Your website’s robots.txt: which crawlers are you letting in?",
};

// Blog posts, rendered to /blog/<slug>/ by build.mjs. Body is trusted HTML.
// Keep claims honest: no invented stats, testimonials or client numbers.
export const posts = [
  {
    slug: "how-do-i-set-up-google-analytics-for-my-small-business-website",
    title: "How Do I Set Up Google Analytics for My Small Business Site?",
    description:
      "A plain guide to setting up Google Analytics 4 on a small business website: create the property, add the tag, check it works and track the actions that matter.",
    date: "2027-01-02",
    excerpt:
      "Google Analytics 4 is free and shows how many people visit your site and what they do. Here's how to set it up, check it's working, and track enquiries.",
    body: `
<p>To set up Google Analytics, create a free Google Analytics 4 property, add a web data stream for your website, then paste the Measurement ID (it starts with "G-") or the Google tag into your site. Google says data collection can take up to 30 minutes to begin, and the Realtime report will confirm it's working.</p>
<p>I'm Jeremy, a web designer in Squamish, BC. Many owners tell me they have no idea how many people visit their site or whether the contact form is being used. Analytics answers that, and the basic setup is quick.</p>

<h2>Step 1: Create your account and property</h2>
<p>Go to analytics.google.com and choose Start Measuring, signing in with a Google account your business controls. Use an account tied to the business, not a past employee's or a web designer's personal one, so you never lose access. Google will ask you to enter:</p>
<ul>
<li>A property name (your business name works)</li>
<li>Your reporting time zone and currency</li>
<li>Your industry and business size</li>
<li>How you plan to use Analytics</li>
</ul>

<h2>Step 2: Add a web data stream</h2>
<p>In Admin, open Data streams under Data collection and modification, choose Add stream, then Web. Enter your website address and a name for the stream. Google recommends keeping enhanced measurement turned on.</p>
<p>Open the stream afterwards and copy the Measurement ID from the stream details. It begins with "G-".</p>

<h2>Step 3: Put the tag on your website</h2>
<p>Google lists a few ways to install it, depending on how your site is built:</p>
<ul>
<li><strong>A website builder or CMS with a Google tag field:</strong> paste the Measurement ID into that field.</li>
<li><strong>A builder with custom HTML:</strong> paste the full Google tag snippet there.</li>
<li><strong>A hand-coded site:</strong> the snippet goes immediately after the opening head tag on every page.</li>
<li><strong>Google Tag Manager:</strong> add the Google Analytics configuration tag.</li>
</ul>
<p>If a web designer runs your site, just send them the Measurement ID and ask them to add it. Don't hand over your Google login.</p>

<h2>Step 4: Check that it's working</h2>
<p>Open your website in one browser tab and the Realtime report in Analytics in another. Click around your own site. You should see yourself appear. Remember that Google says it can take up to 30 minutes for data collection to begin, so give it a little time before worrying.</p>

<h2>What you get automatically</h2>
<p>With enhanced measurement on, Google collects these without extra work:</p>
<ul>
<li>Page views</li>
<li>Scrolls (the first time someone reaches the bottom of a page)</li>
<li>Clicks on links that take people to other websites</li>
<li>Site searches</li>
<li>Embedded YouTube video engagement</li>
<li>File downloads such as PDFs</li>
<li>Form interactions: when someone starts and when they submit a form</li>
</ul>
<p>That's already enough to see which pages people read and whether anyone is sending your contact form.</p>

<h2>Step 5: Mark the actions that matter</h2>
<p>GA4 calls an important action a "key event". Any event you collect can be marked as one: in Admin, open the Key events page and mark the event you care about. For a small business, good candidates are a form submission, a booking, or a click on a phone number or email link (the phone and email clicks may need extra setup by whoever looks after your site).</p>
<p>Without key events you'll see traffic. With them you'll see whether that traffic turns into enquiries.</p>

<h2>What to look at each month</h2>
<ul>
<li><strong>Which pages get visited most.</strong> Those are the ones worth keeping sharp.</li>
<li><strong>Where visitors come from.</strong> Google search, social media, your Google Business Profile or direct visits.</li>
<li><strong>How many enquiries came through.</strong> Compare with your own records.</li>
</ul>
<p>Analytics won't show everyone, and it is different from what Google shows on your business listing. For that, see <a href="/blog/how-do-i-see-how-many-people-found-my-business-on-google/">how to see how many people found you on Google</a>. To see which searches bring people to your site, use Search Console instead: <a href="/blog/how-do-i-set-up-google-search-console-for-my-small-business-website/">how to set up Google Search Console</a>.</p>

<h2>A note on privacy</h2>
<p>Analytics collects information about visitors, so it belongs in your privacy information. Read <a href="/blog/do-i-need-a-cookie-banner-on-my-small-business-website-canada/">whether you need a cookie banner</a> and <a href="/blog/do-i-need-a-privacy-policy-on-my-small-business-website-canada/">whether you need a privacy policy</a>, and check official sources if you're unsure. I'm a web designer, not a lawyer.</p>
<p>Data retention is a setting too. Google says standard properties can keep event data for 2 months or 14 months, so check your data retention setting if you want to look back over longer periods.</p>

<h2>How FreeSite Company can help</h2>
<p>If you'd like a website where this is set up properly from day one, I build custom, hand-coded websites for Canadian small businesses for free. You pay only if you keep it: $9/month for the first 3 months, then $13/month, or $89/year, month-to-month, cancel any time. You can see <a href="/plans">how the plans work</a>, and you own the code.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://support.google.com/analytics/answer/9304153">Google Analytics Help: Set up Analytics for a website and/or app</a></li>
<li><a href="https://support.google.com/analytics/answer/9216061">Google Analytics Help: Enhanced measurement events</a></li>
<li><a href="https://support.google.com/analytics/answer/9355848">Google Analytics Help: Key events</a></li>
<li><a href="https://support.google.com/analytics/answer/7667196">Google Analytics Help: Data retention</a></li>
</ul>
`,
  },
  {
    slug: "how-do-i-find-out-who-owns-my-business-domain-name",
    title: "How Do I Find Out Who Owns My Business's Domain Name?",
    description:
      "Not sure whose name your domain is registered in? Here's how to look it up, what .ca privacy hides, and how to get your domain into your own hands.",
    date: "2027-01-01",
    excerpt:
      "Your web designer or a cousin may have registered your domain years ago. Here's how to check who the registrar is, who the registrant is, and what to do if it isn't you.",
    body: `
<p>To find out who owns your domain, run it through a WHOIS or RDAP lookup, such as ICANN's free lookup tool. It will show you the registrar (the company that holds the registration) and the key dates. The owner's name and email are often hidden, so the quickest way to confirm it's you is to log in to the registrar account. If you can't, you need to sort that out soon, because whoever controls the registration controls your website address and your email.</p>
<p>I'm Jeremy, a web designer in Squamish, BC. I see this a lot: a business owner's domain was registered years ago by a previous designer, a nephew or an agency, and nobody remembers the login. Here's how to untangle it.</p>

<h2>Step 1: Look up the domain</h2>
<p>Go to <a href="https://lookup.icann.org/" rel="noopener" target="_blank">ICANN Lookup</a> and type in your domain (for example, yourbusiness.ca). The record shows the registrar, the dates the domain was created and when it expires, its status and its nameservers. The registrar is the most useful piece: it tells you which company to contact or log in to.</p>
<p>Nameservers tell you where the domain is pointed, which is often your web host or website builder. That's different from the registrar, which is a common source of confusion. If the difference isn't clear, read <a href="/blog/whats-the-difference-between-a-domain-name-and-web-hosting/">Domain Name vs Web Hosting</a> first.</p>

<h2>Step 2: Expect the owner's details to be hidden</h2>
<p>Don't be alarmed if your name isn't shown. For most international domains (.com, .net and similar), registrars publish only a limited subset of registration data under ICANN's current policy, so the owner's contact details are usually redacted.</p>
<p>For .ca domains, CIRA (the Canadian Internet Registration Authority) has hidden the contact details of registrants who are individuals from public WHOIS since 2008, according to CIRA's own guidance. If you want to reach a hidden registrant, CIRA's lookup points you to a message form that passes your note along without revealing their details. So a blank or private record doesn't mean anything is wrong.</p>

<h2>Step 3: Figure out who has the login</h2>
<p>The lookup tells you the registrar. Now you need the account. Try these in order:</p>
<ul>
<li><strong>Search your own email</strong> for the registrar's name, "domain", "renewal" or "invoice". Renewal notices usually go to whoever registered it.</li>
<li><strong>Check your card statements</strong> for annual charges from a registrar. Domains typically renew yearly.</li>
<li><strong>Ask whoever built your site.</strong> A designer may have registered it under their own account, which is quite common. Ask them plainly which account it's in, and whether they'll transfer it to you.</li>
<li><strong>Use the registrar's "forgot password" option</strong> with the email you think was used.</li>
<li><strong>Contact the registrar's support</strong> if you're the rightful owner but the email address is gone. Expect them to ask for proof that you run the business.</li>
</ul>

<h2>Step 4: Make sure it's in your name</h2>
<p>Once you're in the account, check three things:</p>
<ul>
<li><strong>The registrant is your business</strong> (or you), not a designer, agency or former employee.</li>
<li><strong>The contact email is one you control</strong> and check, ideally not tied to a person who may leave.</li>
<li><strong>The expiry date and auto-renew</strong> are set so you don't lose the name by accident.</li>
</ul>
<p>If the domain is registered to someone else, ask them to change the registrant or to transfer it. How that works varies by registrar, so follow their instructions. If you decide to move it to a different company altogether, I've written a walkthrough: <a href="/blog/how-do-i-transfer-my-domain-name-to-a-new-provider-canada/">How Do I Transfer My Domain Name to a New Provider?</a></p>

<h2>Why this matters more than it seems</h2>
<p>Your domain is the address of your website and usually of your business email. If it expires or belongs to someone who has moved on, you can lose both. That can mean missed customer emails, a site that disappears and a scramble to get it back. Checking takes ten minutes and is worth doing once a year.</p>
<p>It's also worth confirming which extension you own. If you only hold the .com, or only the .ca, someone else could register the other. My post on <a href="/blog/should-i-get-a-dot-ca-or-dot-com-domain-for-my-canadian-business/">.ca or .com for a Canadian business</a> covers how to think about that.</p>

<h2>A quick checklist</h2>
<ul>
<li>Look up your domain and note the registrar and expiry date</li>
<li>Find the registrar login, or start the recovery process</li>
<li>Confirm the registrant is your business, not a third party</li>
<li>Use a contact email you'll still have in five years</li>
<li>Turn on auto-renew and add the expiry date to your calendar</li>
<li>Store the login in a password manager, not one person's head</li>
</ul>

<h2>How FreeSite Company can help</h2>
<p>I build Canadian small businesses a custom, hand-coded website for free. If you keep it, it's $9/month for the first three months, then $13/month (or $89/year), month-to-month, cancel any time, and you own the code. Your domain should be just as clearly yours: I can register one for you in your name for $18/year, and you can check what's available with the <a href="/domains">domain search</a>. Details on <a href="/domain-hosting/">domains and hosting</a> are there if you'd like them. If you're stuck tracking down an old domain, feel free to ask and I'll point you in the right direction.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://lookup.icann.org/" rel="noopener" target="_blank">ICANN Lookup</a></li>
<li><a href="https://www.cira.ca/en/resources/news/domains/domain-registration-tips-cira-whois-privacy/" rel="noopener" target="_blank">CIRA: WHOIS and .CA domain privacy, frequently asked questions</a></li>
</ul>
`,
  },
  {
    slug: "how-do-i-change-my-business-name-on-google-business-profile",
    title: "How Do I Change My Business Name on Google Business Profile?",
    description:
      "How to change your business name on Google Business Profile: the steps, why Google wants your real-world name, what not to add, and when you may need to re-verify.",
    date: "2026-12-31",
    excerpt:
      "Edit your profile, change the name, save and wait for Google to review it. The name has to match your real signage and branding, with no keywords or taglines added.",
    body: `
<p>To change your business name on Google, sign in to the Google Account that manages your profile, search your business name, select Edit profile, change the name and select Save. Google reviews the change before it goes live, and if your profile was already verified you might need to verify it again. The name you enter has to match what's on your real signage and branding.</p>
<p>I'm Jeremy, a web designer in Squamish. Rebrands, new partners and "we should add 'Plumbing' to the name so we rank better" come up often, so here's what Google's help pages actually say.</p>

<h2>How to change the name</h2>
<ol>
<li>Sign in to the Google Account linked to your Business Profile.</li>
<li>Search for your business name on Google, or open the Google Maps app and tap <strong>Business</strong>.</li>
<li>Select <strong>Edit profile</strong>.</li>
<li>Change the business name.</li>
<li>Select <strong>Save</strong>.</li>
</ol>
<p>Google says some businesses might need to verify their profile first before making changes. If you haven't verified yet, see <a href="/blog/how-do-i-verify-my-google-business-profile/">How Do I Verify My Google Business Profile?</a> The general editing steps are in <a href="/blog/how-do-i-edit-my-google-business-profile/">How Do I Edit My Google Business Profile?</a></p>

<h2>What name should you use?</h2>
<p>Google's guidelines say your name should reflect your business's real-world name, as used consistently on your storefront, website, stationery and how customers know you. So the cleanest approach is to make the real world match first: update your sign, invoices, business cards and website, then update the profile to the same name.</p>

<h2>What not to put in the name</h2>
<p>Google's guidelines list things that aren't allowed in a business name. A few that come up a lot:</p>
<ul>
<li><strong>Marketing taglines</strong>, such as "Bank Name, Most Convenient Bank".</li>
<li><strong>Business hours</strong>, such as "Open 24 hours".</li>
<li><strong>Phone numbers or website addresses.</strong></li>
<li><strong>Service or product details</strong> that aren't part of your actual name.</li>
<li><strong>Location details</strong> in brackets or after a dash.</li>
<li><strong>All capitals</strong>, unless it's a genuine part of the brand.</li>
<li><strong>Store codes and trademark symbols.</strong></li>
</ul>
<p>Legal terms like "Inc." or special characters are only okay when you have real-world proof, such as signage or invoices that use them.</p>
<p>Google also says that including unnecessary information in your business name isn't permitted and could result in your profile being suspended. That's the main reason I'd steer you away from stuffing "Squamish Plumber Emergency 24/7" into a name that's really "Smith Mechanical". If you're curious what happens next if a profile does get suspended, I wrote <a href="/blog/my-google-business-profile-was-suspended-what-do-i-do/">My Google Business Profile Was Suspended: What Now?</a></p>

<h2>What if my business has a new name?</h2>
<p>If you've genuinely rebranded or changed owners, update everything together so Google sees consistent information:</p>
<ul>
<li>Your sign, vehicle lettering, invoices and business cards.</li>
<li>Your website, including the footer, contact page and page titles.</li>
<li>Your Facebook, Instagram, Apple Maps and Bing listings.</li>
<li>Your business registration, handled through the right official channels (I can't advise on that part).</li>
</ul>
<p>Keep a photo of your new signage handy in case Google asks for proof.</p>

<h2>What to expect after you save</h2>
<ul>
<li><strong>A review period.</strong> Google says changes are reviewed before they go live and gives no set timeline. You can follow progress with the "Check your edit status" link in the help page.</li>
<li><strong>Possible re-verification.</strong> Google says that if you change your name after it's verified, you might need to verify again.</li>
<li><strong>Old name hanging around.</strong> Directories and other sites may keep showing your old name for a while, so check them and update where you can.</li>
</ul>

<h2>A quick checklist before you hit Save</h2>
<ul>
<li>Does the new name match your sign, invoices and website exactly, including spelling and punctuation?</li>
<li>Have you removed any tagline, phone number, hours or city that isn't part of the real name?</li>
<li>Do you have a photo of your signage or an invoice with the name, in case Google asks?</li>
<li>Can you receive the verification code at your listed address or phone if Google asks you to verify again?</li>
</ul>
<p>If you can answer yes to all four, the change usually goes smoothly. If Google rejects it, check the wording against the guidelines above, adjust and submit again rather than repeating the same edit.</p>

<h2>Does the name help you rank?</h2>
<p>People often ask me whether to put the service in the name. I'd rather you spend that effort on things that are allowed: choosing the right categories (see <a href="/blog/how-do-i-choose-google-business-profile-categories/">How Do I Choose Google Business Profile Categories?</a>), adding your services, collecting genuine reviews and keeping your website clear and fast. Those are the same basics in my <a href="/blog/local-seo-checklist-small-business-bc/">local SEO checklist</a>. The risk of a suspension isn't worth a small nudge.</p>

<h2>How FreeSite Company can help</h2>
<p>If you're rebranding, your website probably needs the new name too. I build Canadian small businesses a custom, hand-coded website for free. You see it finished before paying anything, and it's $9/month (then $13/month after three months, or $89/year), month-to-month, cancel any time, only if you keep it. You own the code. I can also help with Google Business Profile setup if you'd like a hand. There's more on the <a href="/add-ons/">add-ons</a> page.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://support.google.com/business/answer/3039617" rel="noopener" target="_blank">Google Business Profile Help: Edit your business information</a></li>
<li><a href="https://support.google.com/business/answer/3038177" rel="noopener" target="_blank">Google Business Profile Help: Guidelines for representing your business</a></li>
</ul>
`,
  },
  {
    slug: "how-do-i-set-my-service-area-on-google-business-profile",
    title: "How Do I Set My Service Area on Google Business Profile?",
    description:
      "How to set or change the service areas on your Google Business Profile: the 20-area limit, the two-hour guideline, why radius no longer works, and how to edit.",
    date: "2026-12-30",
    excerpt:
      "You can list up to 20 cities, postal codes or other areas, kept within roughly two hours' drive of your base. Here's how to set it up and what to avoid.",
    body: `
<p>On Google Business Profile, you set your service area by going to Edit profile, then Location, then Edit next to "Service area". You can add up to 20 cities, postal codes or other areas, and the whole area should stay within about two hours' driving time of your business. You can't draw a radius any more. That's what Google's own help page says, and it's what I'd follow.</p>
<p>I'm Jeremy, a web designer in Squamish. A lot of the trades, cleaners and mobile businesses I talk to travel to their customers, so this setting matters more to them than almost anything else on their profile.</p>

<h2>What a service area actually is</h2>
<p>A service area tells Google, and your customers, which places you travel to. A plumber based in Squamish who also works in Whistler and Pemberton would list those towns. It helps people decide whether to call you before they've even opened your website.</p>
<p>It's different from your address. If you don't serve customers at your business address, Google's help page says to remove the address from your profile (I walk through that in <a href="/blog/can-i-hide-my-home-address-on-google-business-profile/">Can I Hide My Home Address on Google Business Profile?</a>). If you do serve customers at a storefront and also travel, you can show both, which Google calls a hybrid business.</p>

<h2>How to set or change it</h2>
<ol>
<li>Sign in and go to your Business Profile (search your business name while signed in, or use the Google Maps app).</li>
<li>Select <strong>Edit profile</strong>, then <strong>Location</strong>.</li>
<li>Next to <strong>Service area</strong>, select <strong>Edit</strong>.</li>
<li>Choose a suggested area or type your own.</li>
<li>Select <strong>Save</strong>.</li>
</ol>
<p>To remove an area, follow the same steps, take it out of "Selected service areas" and save. Google says approved edits may take up to 48 hours to show on your profile, so don't panic if nothing changes right away.</p>

<h2>The rules to know</h2>
<ul>
<li><strong>Up to 20 areas.</strong> They can be cities, postal codes or other named areas.</li>
<li><strong>About two hours of driving.</strong> Google says the boundaries shouldn't be more than about two hours of driving time from your base.</li>
<li><strong>No radius.</strong> You can't define your area as a distance around your business. If you set one years ago, Google says you can't edit it and need to redefine the area by city, postal code or another area.</li>
<li><strong>Removing every area needs a storefront.</strong> Google says removing all service areas requires a storefront business with its address on the profile.</li>
<li><strong>Some businesses must keep a storefront.</strong> Google notes that age-restricted businesses, such as those selling alcohol, cannabis or weapons, must have a physical storefront.</li>
</ul>

<h2>Which areas should you list?</h2>
<p>List the places you genuinely want to work in and would actually drive to. A few practical thoughts:</p>
<ul>
<li><strong>Start with home base and the next closest towns.</strong> If you're in Squamish, that might mean Squamish, Whistler, Pemberton and North Vancouver. Check the real drive time before you add anything.</li>
<li><strong>Don't pad the list.</strong> Listing 20 places you never visit won't win you jobs. It just brings enquiries you'll have to turn down.</li>
<li><strong>Don't list somewhere far away to look bigger.</strong> Google's guideline is about two hours, and misleading details can put a profile at risk of suspension. If that ever happens, see <a href="/blog/my-google-business-profile-was-suspended-what-do-i-do/">My Google Business Profile Was Suspended: What Now?</a></li>
<li><strong>Don't expect a ranking boost.</strong> Adding areas describes where you work. It doesn't guarantee you'll show up first there. Distance and other factors still play a part, as I explain in <a href="/blog/how-does-google-decide-who-shows-up-near-me-searches/">how Google decides who shows up in "near me" searches</a>.</li>
</ul>

<h2>Match your website to your profile</h2>
<p>Your service area works best when your website says the same thing. If your profile lists Squamish, Whistler and Pemberton, your site should say so in plain words, ideally with a short section for each town you really work in. That consistency is good for customers, and it helps Google understand your business.</p>
<p>Keep those pages honest and useful: the kinds of jobs you do there, how to reach you, and anything locals would want to know. A page that just repeats the town name over and over doesn't help anyone.</p>

<h2>Common mistakes</h2>
<ul>
<li>Leaving your home address public when you don't see customers there.</li>
<li>Forgetting to update the area after expanding or cutting back.</li>
<li>Using a radius that was set years ago, then wondering why it can't be edited.</li>
<li>Saying one thing on Google and another on your website or Facebook page.</li>
</ul>

<h2>How I can help</h2>
<p>I build custom, hand-coded websites for Canadian small businesses for free, with a page for each area you serve if that suits you. If you keep the site, hosting and support are $9/month for the first three months, then $13/month (or $89/year), month-to-month, cancel any time, and you own the code. I can also look after your Google profile as part of the <a href="/add-ons/">add-ons</a>. You can see the details on the <a href="/plans">plans page</a>, and there's no pressure if you just want to ask a question.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://support.google.com/business/answer/9157481">Google Business Profile Help: Manage your service areas</a></li>
</ul>
`,
  },
  {
    slug: "do-i-need-a-cookie-banner-on-my-small-business-website-canada",
    title: "Do I Need a Cookie Banner on My Business Website?",
    description:
      "Does a small Canadian business website need a cookie banner? A plain look at what the Privacy Commissioner says about cookies, tracking and consent.",
    date: "2026-12-29",
    excerpt:
      "Whether you need a cookie banner depends on what your site actually does with visitors' information. Here's how to check, and what Canada's privacy regulator says about cookies and consent.",
    body: `
<p>The honest answer is: it depends on what your website does, not on a rule that says every site needs a pop-up. If your site only shows information and uses nothing but the cookies needed to work, a banner may not add much. If you run ad tracking or similar tools, Canada's privacy regulator expects people to be told clearly and to have a real way to say no. I'm a web designer, not a lawyer, so use this as a plain-language starting point and check the official sources at the end.</p>
<p>I'm Jeremy, a web designer in Squamish. Plenty of small business owners have asked me about this after seeing banners on big sites, so here's how I'd think it through.</p>

<h2>First, what is a cookie?</h2>
<p>A cookie is a small file a website stores in a visitor's browser. Some are needed for the site to work, such as remembering what's in a shopping cart. Others are used to measure traffic or to follow people around the web so they can be shown ads.</p>
<p>Not every cookie is the same, and that's the key point. The privacy question is mostly about what you collect and why, not about the word "cookie" itself.</p>

<h2>What Canada's privacy regulator says</h2>
<p>The Office of the Privacy Commissioner of Canada (OPC) has a policy position on online behavioural advertising, which covers tracking people's browsing to target ads. A few points from it:</p>
<ul>
<li>It says information used for online behavioural advertising will generally constitute personal information, because there is a serious possibility of identifying the person.</li>
<li>It says "opt-out" consent may be reasonable when people are told the purposes clearly (not buried in a privacy policy), told at or before collection, and can easily opt out. The opt-out should take effect immediately and last, and the information collected should be limited, as far as practicable, to non-sensitive information.</li>
<li>It says organizations should not use tracking that people can't decline, and names zombie cookies, super cookies and device fingerprinting as examples.</li>
<li>As a best practice, it says to avoid tracking children, and tracking on websites aimed at children.</li>
</ul>
<p>Notice what that means for a typical small business: the strongest language is about advertising and tracking, not about a plain brochure-style website.</p>

<h2>A quick way to check your own site</h2>
<p>Ask yourself these questions:</p>
<ul>
<li><strong>Do I run ads that follow visitors around (retargeting)?</strong> If so, tell people clearly and give them an easy way to opt out.</li>
<li><strong>Do I use analytics?</strong> Find out what your tool collects and whether it sets cookies. Check your tool's own documentation.</li>
<li><strong>Do I use a Facebook pixel, a live chat widget or embedded videos?</strong> Third-party tools can set their own cookies, so list them.</li>
<li><strong>Do I collect names or emails through forms?</strong> That's personal information even without cookies. See my post on <a href="/blog/do-i-need-a-privacy-policy-on-my-small-business-website-canada/">privacy policies for small business sites</a>.</li>
</ul>
<p>If you answered no to all of them, your site is probably collecting very little. If you answered yes to any, write down which tool, what it collects and why. That list becomes the backbone of your privacy information.</p>

<h2>Cookies are only part of the story</h2>
<p>The OPC's tips for online privacy policies include a heading that says it's about more than cookies. The OPC says that while it's advisable to explain how cookies and similar technologies may be used on your site, you shouldn't stop there. People want to know how their information is automatically collected, for example through cookies and IP addresses. So the policy matters even when no banner is needed.</p>
<p>The OPC's other tips are practical too: make the policy about your own business, be specific, use plain language, make it easy to find, and update it regularly.</p>

<h2>If you do use a banner, make it honest</h2>
<ul>
<li><strong>Say what's happening.</strong> "We use cookies to measure visits and show relevant ads" is clearer than "We value your privacy."</li>
<li><strong>Make "no" as easy as "yes."</strong> A decline button that is hidden or hard to find defeats the purpose.</li>
<li><strong>Don't load the tracking first.</strong> If someone says no, the tracking tool shouldn't run.</li>
<li><strong>Link your privacy policy</strong> from the banner and from your footer.</li>
</ul>

<h2>The simplest approach for most small sites</h2>
<p>The easiest way to stay out of trouble is to collect less. Many small business owners don't need ad retargeting, a stack of plugins and three analytics tools. Fewer third-party tools means fewer cookies, a shorter policy and a faster site (which helps on phones too: see <a href="/blog/why-is-my-website-slow-on-phones/">why websites are slow on phones</a>).</p>
<p>A few things worth noting:</p>
<ul>
<li>Different provinces and customers in other countries can bring different rules. Quebec, for example, has its own law, and if you sell to people outside Canada, other laws may apply. Check official sources or get proper advice.</li>
<li>Rules can change. The OPC's policy position is from 2011 and is still the main cookie-related guidance I could find on its site, so look for updates before you rely on anything here.</li>
</ul>

<h2>How I can help</h2>
<p>When I build a site for a small business, I keep the number of third-party tools down to what you actually need, and I can help you work out where privacy information belongs. If you're curious, you can see <a href="/plans">how the free website works</a>. It's month-to-month, cancel any time, and you see the site before you pay anything. For legal questions, a lawyer or the regulator is the right place to ask.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://priv.gc.ca/en/privacy-topics/advertising-and-marketing/behaviouraltargeted-advertising/gl_ba_1112/">Office of the Privacy Commissioner of Canada: Guidelines on privacy and online behavioural advertising</a></li>
<li><a href="https://www.priv.gc.ca/en/privacy-topics/collecting-personal-information/02_05_d_56_tips2/">Office of the Privacy Commissioner of Canada: Ten tips for a better online privacy policy</a></li>
</ul>
`,
  },
  {
    slug: "how-do-i-remove-or-merge-a-duplicate-google-business-profile",
    title: "How Do I Remove or Merge a Duplicate Google Business Profile?",
    description:
      "Two Google listings for one business? Here's how to tell which to keep, remove a duplicate you created, merge two on Maps, or claim one someone else made.",
    date: "2026-12-28",
    excerpt:
      "If your business shows up twice on Google, you can usually remove the extra one or ask for a merge on Google Maps. Here's how to choose and what you could lose.",
    body: `
<p>If your business appears twice on Google, first decide which listing is the one you want to keep. Then either remove the extra profile you created yourself, or ask Google to merge the two by reporting a suggestion on Google Maps. Google says each business can have only one Business Profile, so the extra one is the problem, not a bonus.</p>
<p>I'm Jeremy, a web designer in Squamish. Duplicates are common: someone sets up a profile years ago, forgets the login, and then a second one gets made. The good news is that Google has a clear process. The catch is that removing the wrong one can delete things you'd rather keep.</p>

<h2>Why duplicates happen</h2>
<p>Google's help page says a profile can be flagged as a duplicate for three reasons:</p>
<ul>
<li>A verified profile already exists for the same business.</li>
<li>Multiple profiles share the same address.</li>
<li>One business has several profiles for different services.</li>
</ul>
<p>A profile flagged this way doesn't show up in Search or Maps, which can be why your new listing seems to be missing.</p>

<h2>Step 1: Decide which one to keep</h2>
<p>Before you touch anything, search your business name and note every listing. Compare them on three things:</p>
<ul>
<li><strong>Reviews.</strong> Google says removing a profile deletes its content, so a listing with lots of reviews is usually the keeper.</li>
<li><strong>Who controls it.</strong> Keep the one you can actually log in to and edit.</li>
<li><strong>Accuracy.</strong> The right address, phone number and hours matter, but those are easy to fix on the one you keep.</li>
</ul>

<h2>Option A: Remove a duplicate you made by mistake</h2>
<p>If you created a second profile for a business you already verified, Google says you can remove it without affecting your verified listing. Use Google's "Remove a Business Profile from your Google Account" instructions.</p>
<p>One warning from Google: removing a profile deletes all of its content and removes its linked managers. Double-check that you've selected the extra profile, not the real one.</p>

<h2>Option B: Merge two profiles on Google Maps</h2>
<p>If both listings are the same business at the same place, you can ask for a merge. Google's steps point you to reporting a suggestion on Google Maps (the duplicate section of its Maps help). A few things to know:</p>
<ul>
<li>The profiles must represent the same business and should have the same information, so tidy up names and addresses first.</li>
<li>Google reviews every merge request, so it isn't instant.</li>
<li>Reviews are combined, but replies to reviews may be lost. If you've written careful replies, save a copy first.</li>
</ul>

<h2>Option C: Someone else owns the other listing</h2>
<p>If the duplicate is verified and controlled by someone else, such as a former employee or a web company, request ownership. Google says the current owner has 3 days to respond:</p>
<ul>
<li><strong>Approved:</strong> you get an email and can manage it.</li>
<li><strong>Denied:</strong> you can appeal, or suggest an edit to the business info on Maps.</li>
<li><strong>No response after 3 days:</strong> you may be able to claim it, though Google notes that option isn't always available.</li>
</ul>
<p>If the profile exists but isn't verified, you can claim and verify it instead. I walk through that in <a href="/blog/someone-else-owns-my-google-business-profile-how-do-i-claim-it/">what to do when someone else owns your profile</a> and <a href="/blog/how-do-i-verify-my-google-business-profile/">how to verify your profile</a>.</p>

<h2>When two listings are not duplicates</h2>
<p>Sometimes Google gets it wrong. Two eligible, distinct businesses can each have a profile at the same address if they have different names and clearly different signage. That covers separate brands, rebranded businesses, departments inside another business and individual practitioners sharing a location. If yours was wrongly flagged, Google says to contact Business Profile support using its duplicate-business option. If both businesses serve customers in the same spot, you may need photos of permanent signage showing both.</p>

<h2>Avoid creating duplicates in the first place</h2>
<ul>
<li><strong>Moved?</strong> Google says not to make a new profile. Edit the address on the existing one.</li>
<li><strong>Offer several services?</strong> Don't make one profile per service. List them all on one profile; see <a href="/blog/how-do-i-add-services-to-my-google-business-profile/">how to add services</a>.</li>
<li><strong>Not sure you already have one?</strong> Search before you create. If you can't find your login, <a href="/blog/how-do-i-edit-my-google-business-profile/">this guide to editing your profile</a> covers getting back in.</li>
<li><strong>Hired someone to set it up?</strong> Ask which Google account owns it, and keep your own login as an owner.</li>
</ul>
<p>Also keep an eye on any listing that has been suspended, which is a different problem, covered in <a href="/blog/my-google-business-profile-was-suspended-what-do-i-do/">what to do if your profile was suspended</a>.</p>

<h2>How FreeSite Company can help</h2>
<p>If untangling this sounds like a headache, I set up and clean up Google Business Profiles as part of the <a href="/add-ons/">add-ons</a>, and I build your website for free so your listing and site point to the same details. It's month-to-month and you can cancel any time. You can see the plans at <a href="/plans">/plans</a>.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://support.google.com/business/answer/12756178" rel="noopener" target="_blank">Google Business Profile Help: Resolve duplicate profiles &amp; ownership issues</a> (checked December 2026)</li>
<li><a href="https://support.google.com/business/answer/4669139" rel="noopener" target="_blank">Google Business Profile Help: Duplicate profiles</a> (checked December 2026)</li>
</ul>
`,
  },
  {
    slug: "how-do-i-add-a-booking-button-to-my-google-business-profile",
    title: "How Do I Add a Booking Button to My Google Business Profile?",
    description:
      "Add a booking button to your Google Business Profile in a few clicks: where to find it, what link to use, and how to hide a third-party booking provider.",
    date: "2026-12-27",
    excerpt:
      "Google lets you add your own booking link to your Business Profile, and it shows up as a button in Search and Maps. Here are the steps and what to link to.",
    body: `
<p>You add a booking button by opening your Business Profile in Google Search or Maps, choosing <strong>Booking</strong>, then <strong>Add link</strong>, pasting the web address of your booking page and saving. The link then appears as a button on your profile in both Search and Maps. It takes a couple of minutes, but what you link to matters more than the clicks.</p>
<p>I'm Jeremy, a web designer in Squamish. Plenty of owners tell me customers phone to ask "can I book online?" when a booking page already exists, just not where people are looking. Your Google profile is usually the first place they look.</p>

<h2>Step by step</h2>
<p>These are the steps from Google's help page for adding a booking link. You'll need to be signed in to the Google account that manages the profile (if you can't get in, see <a href="/blog/how-do-i-verify-my-google-business-profile/">how to verify your Business Profile</a>).</p>
<ol>
<li>Search for "my business" on Google while signed in to open your profile.</li>
<li>In Google Search, select <strong>Booking</strong>. In Google Maps, select <strong>Edit profile</strong>, then <strong>Booking</strong>.</li>
<li>Select <strong>Add link</strong>. If you already have links, select <strong>Add another link</strong>.</li>
<li>Enter the address (URL) you want the button to open.</li>
<li>Select <strong>Save</strong>.</li>
</ol>
<p>Google's menus change from time to time, so if a label looks slightly different, look for the Booking section. For the general layout of the editor, see <a href="/blog/how-do-i-edit-my-google-business-profile/">how to edit your Business Profile</a>.</p>

<h2>What should the link go to?</h2>
<p>Send people to the page where they can actually finish booking, not your home page. If they land on a general page and have to hunt for the booking form, many will give up and move on.</p>
<ul>
<li><strong>A booking page on your own website.</strong> This keeps customers on a site you control, with your branding, your service list and your contact details around it.</li>
<li><strong>A specific service's booking page,</strong> if you're a one-service business such as a single tour or a single class type.</li>
<li><strong>A phone-friendly page.</strong> Most people tap this button on a phone, so check it on one before you save it.</li>
</ul>
<p>If you don't have a booking page yet, I cover the options in <a href="/blog/how-do-i-add-online-booking-to-my-small-business-website/">how to add online booking to your website</a>.</p>

<h2>If you have more than one link</h2>
<p>Google allows up to 10 links in each category. If you have more than one, open <strong>Booking</strong>, choose <strong>Set preferred link</strong>, pick the one you want and save. The preferred link shows at the top, marked "Business preferred". Use that for the link you most want people to use.</p>

<h2>What if a third-party booking tool shows up on its own?</h2>
<p>Google notes that third-party booking providers can appear on your profile automatically. If one is showing that you don't want, go back to <strong>Booking</strong> and switch that provider off, then confirm. You can switch it back on later. Your own links can be edited or removed at any time.</p>
<p>Check this section now and then. It's easy to forget that a provider you tried once is still listed.</p>

<h2>Things to know before you start</h2>
<ul>
<li>Local business links aren't available through the Business Profile API or spreadsheet upload, so each one has to be added by hand.</li>
<li>Google's page doesn't list extra eligibility rules for adding your own link, but booking through a provider is handled separately, so check Google's provider resources if that's what you want.</li>
<li>Test the button after saving. Search for your business, tap it, and go through the booking as a customer would.</li>
<li>Make sure the booking page is on a secure address that loads quickly on a phone. If you're not sure, see <a href="/blog/why-is-my-website-slow-on-phones/">why websites are slow on phones</a>.</li>
</ul>

<h2>Tips to get more bookings from the button</h2>
<ul>
<li><strong>Match the wording.</strong> If the button says "Book" and the page says "Contact us", people hesitate. Use the same words on both.</li>
<li><strong>Keep the form short.</strong> Name, phone, the service and a preferred time is usually plenty. Every extra field costs you a few people.</li>
<li><strong>Show hours and the service area.</strong> Customers want to know you work in their town before they commit, so keep those details current on your profile and your page.</li>
<li><strong>Confirm quickly.</strong> An automatic email or text saying "we got your request" reassures people, and a prompt personal reply keeps them from booking someone else.</li>
<li><strong>Review it every season.</strong> If your services or prices change, update the booking page and check that the profile link still opens it.</li>
</ul>
<p>It's also worth looking at your profile as a customer on a phone, in daylight, with one thumb. If the button is easy to spot and the next page is clear, you've done the job.</p>

<h2>When there's nothing to book yet</h2>
<p>If you take quotes or consultations rather than fixed appointments, you may not need online booking at all. A clear contact or quote form can do the same job, and you can link to it from your profile's website field. The point is to give customers one obvious next step.</p>

<h2>How FreeSite Company can help</h2>
<p>If you don't have a booking page yet, I can build your website for free with online booking as an add-on, and set up your Google Business Profile so the two work together. You can see how it works on the <a href="/online-booking-website/">online booking website page</a> or look at the <a href="/add-ons/">add-ons</a>. It's month-to-month and you can cancel any time.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://support.google.com/business/answer/6218037" rel="noopener" target="_blank">Google Business Profile Help: Add or edit booking links</a> (checked December 2026)</li>
</ul>
`,
  },
  {
    slug: "my-google-business-site-stopped-working-what-do-i-do",
    title: "My Google Business Website Stopped Working: What Now?",
    description:
      "Google's free business.site websites were shut down in 2024. If yours now shows 'page not found', here's what happened and how to replace it properly.",
    date: "2026-12-26",
    excerpt:
      "Google switched off the free websites built from Business Profiles in 2024. Here's what happened, what to check, and how to replace yours with a site you own.",
    body: `
<p>If the free website you made through your Google Business Profile (the kind ending in <strong>business.site</strong>) now shows "page not found", it isn't broken and it isn't coming back. Google discontinued those websites in 2024. The fix is to build a new website on a domain you own, then point your Google profile at it.</p>
<p>I'm Jeremy, a web designer in Squamish. I still meet owners who set one of these up years ago, forgot about it, and only noticed when a customer said the link was dead. Here's what happened and how to sort it out.</p>

<h2>What Google actually did</h2>
<p>Google's help page says that as of March 5, 2024, websites made with Google Business Profiles are no longer available. For a few months, the old addresses redirected visitors to the business's profile on Google Maps. Google said that redirect would only last until June 10, 2024. After that, anyone visiting the old address gets a "Page not found" error.</p>
<p>So if your old link has been dead for a while, that's why. Nothing you did caused it, and there's nothing to log in and "turn back on".</p>

<h2>Step 1: Find everywhere the old link lives</h2>
<p>The dead address is probably still sitting in places you've forgotten. Check:</p>
<ul>
<li>The website field on your Google Business Profile.</li>
<li>Your Facebook and Instagram bios.</li>
<li>Email signatures, invoices and quotes.</li>
<li>Business cards, flyers, truck lettering and signs.</li>
<li>Directory listings such as <a href="/blog/how-do-i-add-my-business-to-apple-maps-and-bing/">Apple Maps and Bing</a>.</li>
</ul>
<p>Make a short list. You'll update each one once the new site is live.</p>

<h2>Step 2: Decide what the replacement needs to do</h2>
<p>The old business.site pages were quick one-page sites built from your profile information. A replacement can do a lot more. Most small businesses should plan for:</p>
<ul>
<li>A clear home page that says what you do and where.</li>
<li>A page for each main service, with the town names you serve.</li>
<li>Real photos of your work or your shop.</li>
<li>Your phone number, hours and a contact or quote form.</li>
<li>Your own domain, such as <em>yourbusiness.ca</em>, and ideally an email address to match.</li>
</ul>
<p>If you aren't sure what to include, <a href="/blog/what-pages-does-a-small-business-website-need/">what pages a small business website needs</a> walks through it.</p>

<h2>Step 3: Get a domain you own</h2>
<p>This is the part the old setup never gave you. A website on your own domain means the address is yours, and no platform decision can take it away. Search for a name at <a href="/domains">our domain search</a>, and if you're torn on the ending, see <a href="/blog/should-i-get-a-dot-ca-or-dot-com-domain-for-my-canadian-business/">.ca or .com for a Canadian business</a>. If you ever had a domain pointing at the old site, check it with whoever registered it, since it may still be yours to reuse.</p>

<h2>Step 4: Update your Google Business Profile</h2>
<p>Once the new site is live, replace the dead link in your profile's website field. The steps for changing profile details are in <a href="/blog/how-do-i-edit-my-google-business-profile/">how to edit your Google Business Profile</a>. Edits can take a little while to appear, so check back after a day or two.</p>
<p>Then work through your list from Step 1 and swap the old address everywhere else. Keep your business name, address and phone number identical on the website and the profile. Consistency helps people (and Google) trust that they belong to the same business.</p>

<h2>Step 5: Check that Google can find the new site</h2>
<p>A brand new site takes time to appear in search. Setting up <a href="/blog/how-do-i-set-up-google-search-console-for-my-small-business-website/">Google Search Console</a> lets you submit the site and see whether it's been picked up. Expect days to weeks rather than hours. <a href="/blog/how-long-does-it-take-for-a-new-website-to-show-up-on-google/">How long a new website takes to show up on Google</a> explains the timing.</p>

<h2>Things to avoid</h2>
<ul>
<li><strong>Don't leave the dead link in place.</strong> A broken link on your profile costs you enquiries from people who were ready to contact you.</li>
<li><strong>Don't rush into a site you can't take with you.</strong> Ask who owns the domain, who owns the code and content, and what it costs to leave.</li>
<li><strong>Don't remove your profile.</strong> The Google Business Profile itself is separate and still works. Only the free website add-on was shut down.</li>
</ul>

<h2>How FreeSite Company can help</h2>
<p>If you'd like a replacement without a big upfront cost, I build custom, hand-coded websites for Canadian small businesses for free. If you keep it, hosting and support are $9/month for the first 3 months, then $13/month (or $89/year), month-to-month, cancel any time, and you own the code. I can also help with a domain and with updating your Google profile. See the <a href="/plans">plans</a> if you're curious, and no pressure either way.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.seroundtable.com/google-business-profiles-websites-now-shut-down-36999.html">Search Engine Roundtable: Google Business Profiles Websites Now Shut Down</a>, quoting Google's help page</li>
<li><a href="https://searchengineland.com/google-business-profile-websites-are-now-redirected-to-google-maps-438154">Search Engine Land: Google Business Profile websites are now redirected to Google Maps</a></li>
</ul>
`,
  },
  {
    slug: "someone-else-owns-my-google-business-profile-how-do-i-claim-it",
    title: "Someone Else Owns My Google Business Profile: How Do I Claim It?",
    description:
      "Your business is on Google but someone else manages the profile. Here's how to request ownership, what the 3-day wait means and what to do if denied.",
    date: "2026-12-25",
    excerpt:
      "If Google says someone else may manage your Business Profile, you can request access. Here's the process, the 3-day wait, and what to do if the request is denied.",
    body: `
<p>Search for your business on Google's profile sign-up page, pick it from the list, and if it says "Someone else may manage this Business Profile", choose <strong>Request Access</strong> and fill out the form. Google emails the current owner, who has 3 days to respond. If they say yes, you're in. If they ignore it, you may be able to claim the profile yourself.</p>
<p>I'm Jeremy, a web designer in Squamish. This comes up more than you'd think: a former employee, an old web designer or a well-meaning nephew set the profile up years ago and nobody remembers which email they used. Here's how to take it back.</p>

<h2>Step 1: Find out whether it's really owned</h2>
<p>Before requesting anything, check the obvious places:</p>
<ul>
<li>Search your business name while signed in to every Google account you've ever used, including old work emails.</li>
<li>Ask staff, family and past web designers if they ever created the profile.</li>
<li>Look for a "Manage this profile" option on the listing itself.</li>
</ul>
<p>If you do find it under your own account, you're done, and you can go straight to <a href="/blog/how-do-i-edit-my-google-business-profile/">editing your profile</a>. If the profile was never claimed, you don't need ownership: you just need to verify it, and <a href="/blog/how-do-i-verify-my-google-business-profile/">here's how</a>.</p>

<h2>Step 2: Request access</h2>
<p>This is Google's process for a storefront or hybrid business (one with a customer-facing location):</p>
<ul>
<li>Go to <strong>business.google.com/add</strong>.</li>
<li>Enter your business name and address.</li>
<li>Choose your business from the list. If it's already managed, you'll see the "Someone else may manage this Business Profile" message.</li>
<li>Select <strong>Request Access</strong> (only if you're authorized to manage the business).</li>
<li>Fill out the form and select <strong>Submit</strong>.</li>
</ul>
<p>You'll get a confirmation email, and you can check the status by signing in to your Business Profile or using the link in that email.</p>

<h2>What happens during the 3 days</h2>
<p>Google notifies the current owner by email, and they have <strong>3 days</strong> to respond. There are three possible outcomes:</p>
<ul>
<li><strong>Approved:</strong> you get an approval email and can manage the profile.</li>
<li><strong>Denied:</strong> you get a rejection email. You can still suggest an edit to the profile, or appeal the decision.</li>
<li><strong>No response:</strong> you may be able to claim it. Open the confirmation email, select <strong>View request</strong>, then <strong>Verify</strong>, and follow the steps on screen. Google notes the claim option isn't always available.</li>
</ul>

<h2>If you're a service-area business</h2>
<p>If you travel to customers and don't have a public storefront, Google's process is different: you contact Google's Business Profile support instead. Google says to enter "Transfer ownership of listing" in the help field and pick the same phrase as the issue description. If you're hiding a home address, my post on <a href="/blog/can-i-hide-my-home-address-on-google-business-profile/">hiding your address on Google</a> explains how service-area profiles work.</p>

<h2>Mistakes to avoid</h2>
<ul>
<li><strong>Don't create a second profile to get around it.</strong> Duplicates split your reviews and photos, and they can cause trouble later. Claim the original.</li>
<li><strong>Don't wait.</strong> The profile is the first thing many people see, and if details like hours or your phone number are wrong, you can't fix them without access.</li>
<li><strong>Use an email you'll keep.</strong> Make the owner a business email you control, not a personal address that belongs to an employee or contractor. Add other people as managers rather than sharing a password.</li>
<li><strong>Keep a record.</strong> Note the date of your request and save the confirmation email in case you need to appeal.</li>
</ul>

<h2>What to do once you have it</h2>
<p>Take a few minutes to check that everything on the profile is right:</p>
<ul>
<li>Business name, address, phone and website link</li>
<li>Regular hours and <a href="/blog/how-do-i-set-holiday-hours-on-google-business-profile/">holiday hours</a></li>
<li>Categories and services</li>
<li>Photos that actually look like your business today</li>
</ul>
<p>Old profiles often still list a previous phone number or a website that no longer exists, and that's costing you calls.</p>

<h2>If it's not working</h2>
<p>If the owner is gone, the request keeps getting denied or you can't see a claim option, Google's Business Profile support is the next step, and you can appeal a denial. It can take patience, so keep your confirmation emails handy. I can't speed up Google's decisions, but I'm happy to point you in the right direction.</p>

<h2>How FreeSite Company can help</h2>
<p>I build Canadian small businesses a custom, hand-coded website for free, and you only pay $9/month if you decide to keep it (month-to-month, cancel any time). Once your Google profile is in your hands, linking it to a fast site that matches is a good next step. If you're not sure where your profile stands, <a href="/#apply">tell me about your business</a> and I'll have a look.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://support.google.com/business/answer/4566671" rel="noopener" target="_blank">Google Business Profile Help: Request ownership of a Business Profile</a></li>
</ul>
`,
  },
  {
    slug: "how-do-i-see-how-many-people-found-my-business-on-google",
    title: "How Do I See How Many People Found My Business on Google?",
    description:
      "Google Business Profile has a free Performance page showing searches, views, calls, directions and website clicks. Here's where to find it and how to read it.",
    date: "2026-12-24",
    excerpt:
      "Your Google Business Profile has a free Performance page that shows how people found you and what they did next. Here's where to find it and what the numbers do and don't tell you.",
    body: `
<p>You can see it for free in your Google Business Profile: open your profile, click <strong>Performance</strong>, pick a date range and click <strong>Apply</strong>. You'll see how many people viewed your profile, which search terms found you, and how many tapped to call, get directions or visit your website. You need a verified profile to see any of it.</p>
<p>I'm Jeremy, a web designer in Squamish. Business owners often tell me they have no idea whether their online presence is doing anything. This page is the quickest way to find out, and it's already sitting in your account.</p>

<h2>Where to find Performance</h2>
<p>According to Google's help page, here's the route:</p>
<ul>
<li><strong>On a computer:</strong> search for your business name (or "my business") while signed in to the Google account that manages the profile, click <strong>Performance</strong>, choose a time period at the top, then click <strong>Apply</strong>.</li>
<li><strong>On your phone:</strong> open the Google Maps app, tap <strong>Business</strong> at the bottom right, tap <strong>See more</strong> next to "Performance", choose a time period and tap <strong>Apply</strong>.</li>
</ul>
<p>If you don't see it, your profile probably isn't verified yet. My guide on <a href="/blog/how-do-i-verify-my-google-business-profile/">verifying your Google Business Profile</a> walks through that. Google also says only the metrics that apply to your business appear, so your screen may differ from a friend's.</p>

<h2>What each number means</h2>
<p>Google lists these metrics. Which ones you see depends on your business:</p>
<ul>
<li><strong>Views:</strong> how many times your profile was viewed on Search and Maps. Google says a person is counted once a day, so this counts unique visitors per day rather than every refresh.</li>
<li><strong>Searches:</strong> the search terms people used to find your business.</li>
<li><strong>Calls:</strong> taps on the call button. Google notes you need a phone number on your profile for this to work.</li>
<li><strong>Directions:</strong> requests for directions to your location.</li>
<li><strong>Website clicks:</strong> taps on your website link.</li>
<li><strong>Messages:</strong> separate message conversations started from your profile.</li>
<li><strong>Bookings:</strong> completed bookings, which require a booking provider.</li>
<li><strong>Menus, products and offers:</strong> views and clicks on those items, if you've added them.</li>
</ul>

<h2>The search terms report</h2>
<p>This one is the most useful for planning. It shows the words people typed or spoke before finding you. If you're a plumber and the top terms are about hot water tanks, that tells you what people actually want from you, and it's worth making sure your services and website mention it. If terms you expected aren't there, your profile may need better <a href="/blog/how-do-i-choose-google-business-profile-categories/">categories</a> or a fuller <a href="/blog/how-do-i-add-services-to-my-google-business-profile/">services list</a>.</p>
<p>Google says the searches metric is updated at the start of each month and can take up to 5 days to appear, so don't panic if last month's terms aren't there on the 1st. It also says you can't directly manage these queries. The way to show up for more of them is to improve your local ranking.</p>

<h2>What the numbers can't tell you</h2>
<p>These figures are a guide, not a complete count. A few honest limits:</p>
<ul>
<li><strong>Calls are taps, not conversations.</strong> Google notes that calls dialled manually, or ended before connecting, can make the performance page differ from the calls you actually received.</li>
<li><strong>Counts can be lower than your notifications.</strong> Because a person is counted once a day, the Performance page may show fewer than you'd expect.</li>
<li><strong>Paid and unpaid are mixed.</strong> Google says the data includes both organic results and Google Ads, so if you've run ads, the totals include them.</li>
<li><strong>Directions are filtered.</strong> Google says it changed the directions count to filter out multiple taps, cancellations and spam.</li>
<li><strong>Not everything is on your profile.</strong> People who find you by typing your website address or from a friend's text never appear here.</li>
</ul>
<p>Use the page to spot direction and trends, not to settle exact numbers.</p>

<h2>A simple monthly habit</h2>
<p>You don't need a spreadsheet. Once a month, set the date range to the last month and jot down four things: views, calls, website clicks and directions. After a few months you can see whether changes are working. For example:</p>
<ul>
<li>Added photos? Check whether views and directions went up. (See <a href="/blog/what-photos-should-i-add-to-my-google-business-profile/">what photos to add</a>.)</li>
<li>Asked for reviews? Watch calls and website clicks. (More in <a href="/blog/how-do-i-get-more-google-reviews-for-my-small-business/">getting more Google reviews</a>.)</li>
<li>Lots of views but few clicks? Your profile may be missing a clear description, hours or services.</li>
<li>Lots of website clicks but few enquiries? The problem is probably on the website, such as a slow page or a hard-to-find contact button.</li>
</ul>
<p>Seasonal swings are normal, especially in a tourism town. Compare the same month year over year when you can, not just last month against this month.</p>

<h2>Tracking what happens after the click</h2>
<p>The Performance page stops at your profile. To know what visitors do once they land on your website, you'd look at your website's own analytics or at where enquiries come from. If you take bookings or enquiries through your site, a built-in <a href="/website-with-crm">CRM</a> lets you see each lead and where it came from, so you aren't guessing.</p>

<h2>How FreeSite Company can help</h2>
<p>If you'd like a hand with any of this, I build custom, hand-coded websites for Canadian small businesses for free. You pay $9/month for the first 3 months, then $13/month, or $89/year, month-to-month, and you can cancel any time. I can also set up your Google Business Profile as an add-on, and you can see what else is available on the <a href="/add-ons/">add-ons page</a>. No pressure either way. The Performance page is free and worth a look today.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://support.google.com/business/answer/9918094" rel="noopener" target="_blank">Google Business Profile Help: Understand your Business Profile performance and insights</a> (checked December 2026)</li>
</ul>
`,
  },
  {
    slug: "do-i-need-my-tsbc-licence-number-on-my-contractor-website-bc",
    title: "Do I Need My TSBC Licence Number on My Website?",
    description:
      "BC electrical, gas and refrigeration contractors must show their Technical Safety BC licence number in advertising. Here's what that means for your website.",
    date: "2026-12-23",
    excerpt:
      "If you're a licensed electrical or gas contractor in BC, Technical Safety BC requires your licence number in your digital and print advertising. Here's how to handle it on your website.",
    body: `
<p>If you're a licensed electrical, gas, elevating device, or boiler, pressure vessel and refrigeration contractor in BC, yes: Technical Safety BC (TSBC) says the Safety Standards General Regulation requires you to include your TSBC licence number in "all digital and print advertising." A website is digital advertising, so the safe move is to put your number on it where visitors can see it.</p>
<p>I'm Jeremy, a web designer in Squamish, and I build sites for trades businesses. This comes up often enough that it's worth laying out plainly. I'm not a lawyer or a regulator, so use this as a practical guide and read TSBC's own page (linked at the bottom) for the rules that apply to you.</p>

<h2>Who this applies to</h2>
<p>According to TSBC's advertising guidelines, the requirement covers licensed contractors in four areas:</p>
<ul>
<li>Electrical</li>
<li>Gas</li>
<li>Elevating devices</li>
<li>Boilers, pressure vessels and refrigeration</li>
</ul>
<p>If you're an electrician, gas fitter or refrigeration contractor working under your own TSBC contractor licence, that's you. Other trades, plumbing for example, are regulated differently, so check with your own regulator or municipality rather than assuming the same rule applies.</p>

<h2>What the number looks like</h2>
<p>TSBC shows the format as <strong>TSBC LXX1234567</strong> or <strong>LIC-1234567</strong>. Copy it exactly as it appears on your licence, and double-check it. A typo on a licence number defeats the purpose.</p>

<h2>Where to put it on your website</h2>
<p>TSBC's page points to its Advertising Guidelines document for placement details, so read that before you finalize anything. In practice, I'd make it easy to find and hard to miss:</p>
<ul>
<li><strong>In the footer of every page.</strong> It's there on every page without cluttering your layout.</li>
<li><strong>On your contact and services pages.</strong> That's where people decide whether to call.</li>
<li><strong>Beside your phone number on the home page.</strong> Visitors who came to check you out will see it right away.</li>
<li><strong>On your Google Business Profile and social media pages.</strong> TSBC's rule is about advertising generally, not only your website. Your profile description and your Facebook or Instagram "About" sections are worth checking too. My post on <a href="/blog/how-do-i-write-a-google-business-profile-description/">writing a Google Business Profile description</a> can help with the wording.</li>
</ul>
<p>Make it readable as ordinary text, not just a picture. Text is easier for visitors on small screens to read, and for search engines and screen readers to pick up.</p>

<h2>The optional TSBC badge</h2>
<p>TSBC offers contractors a digital badge in six styles. If you use one, it has to be accompanied by your licence number, and TSBC lets you use only its three colour schemes: black logo on white, white logo on black, or white logo on blue. You can resize it but not alter, cover or obstruct the logo. TSBC also says the badge may be used only with a valid, active licence, and must be removed immediately if the licence expires, is suspended or is cancelled. So if you add the badge, put "remove badge if licence lapses" on your own checklist.</p>

<h2>Why it's good for business too</h2>
<p>Letting someone into their home or business is a big ask. TSBC says including the number helps it investigate and enforce against unlicensed workers, and it offers a Find a Licensed Contractor tool where the public can look up contractors licensed in BC and see any enforcement action on their record since 2022. A visible number tells customers you're confident they can check. It also sets you apart from unlicensed operators, which is a real advantage when you're competing on price.</p>

<h2>What if I'm not sure which rules apply to me?</h2>
<p>Start with TSBC's advertising guidelines page, then contact TSBC directly if your situation is unclear. That's especially worth doing if you work across several trades, subcontract under someone else's licence, or run more than one business name. Each business or brand that advertises regulated services may need its own correct details, so it's better to ask before you publish than to rewrite a site afterwards.</p>
<p>One habit I'd suggest either way: keep a single note with your licence number, its exact format and your renewal date, so whoever updates your website, truck lettering or flyers uses the same details every time.</p>

<h2>A quick checklist for your site</h2>
<ul>
<li>Licence number in the footer of every page</li>
<li>Licence number near the phone number or quote button on the home page</li>
<li>Licence number on your Google Business Profile and social accounts</li>
<li>Number typed exactly as TSBC issued it</li>
<li>Badge (if used) unaltered and removed if your licence lapses</li>
<li>A reminder to update the site whenever your licence details change</li>
</ul>
<p>For the rest of what a trades site needs, such as tap-to-call, service pages and service areas, see <a href="/blog/what-should-a-plumber-website-have/">What Should a Plumber's Website Have?</a> (the checklist applies to electricians and HVAC too) and <a href="/blog/what-should-a-contractor-website-have/">What Should a Contractor's Website Have?</a></p>

<h2>How FreeSite Company can help</h2>
<p>I build custom, hand-coded websites for Canadian small businesses for free. If you keep it, it's $9/month for the first three months and $13/month after that (or $89/year), month-to-month, cancel any time, and you own the code. For a <a href="/free-website-for-trades/">trades business</a> I'd put your licence number in the footer from day one, and I can update it whenever your details change. Online booking, a CRM and Google Business Profile setup are available as <a href="/add-ons/">add-ons</a>. No pressure either way.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.technicalsafetybc.ca/regulatory-resources/codes-standards-regulations/advertising-guidelines" rel="noopener" target="_blank">Technical Safety BC: Advertising Guidelines</a></li>
</ul>
`,
  },
  {
    slug: "how-long-does-it-take-for-a-new-website-to-show-up-on-google",
    title: "How Long Until a New Website Shows Up on Google?",
    description:
      "A new website can be found by Google in days, but ranking takes longer. Here's what Google says about timing, how to check you're indexed and how to help.",
    date: "2026-12-22",
    excerpt:
      "Google can index a new site in a day or so, or take weeks. Here's what Google itself says about timing, and what you can do to help it along.",
    body: `
<p>Google can sometimes add a brand new website to its index within a day or so, but it can also take weeks, and nobody outside Google can promise a date. Google's own documentation says indexing "typically takes only a day or so, but can take much longer in some cases." Showing up at all and ranking well for the searches you care about are two different things, and the second one takes longer.</p>
<p>I build websites for small businesses, so this is the question I hear right after launch: "It's live. Why can't I find it?" Here's what's normal, and what you can do.</p>

<h2>Being indexed isn't the same as ranking</h2>
<p>There are three stages, and it helps to keep them apart:</p>
<ul>
<li><strong>Discovered:</strong> Google finds out your site exists, usually by following links from pages it already knows about.</li>
<li><strong>Indexed:</strong> Google adds your pages to its index so they can appear in results.</li>
<li><strong>Ranking:</strong> Your pages show up for particular searches, in a particular position.</li>
</ul>
<p>Google's SEO starter guide says that most sites are found automatically, and that crawlers "explore the web constantly." It also says changes can take effect in "a few hours" or "several months," and suggests waiting a few weeks before judging whether something worked. So if your site isn't ranking on day three, that's not a sign anything is broken.</p>

<h2>How to check whether Google has found your site</h2>
<p>Google's guide suggests a simple test: search for <strong>site:yourdomain.ca</strong> (with your real domain, no spaces). If pages from your site appear, they're in the index. If nothing shows up, you're not indexed yet, or something is blocking it.</p>
<p>A more reliable way is Google Search Console, which is free. Its URL Inspection tool tells you whether a specific page is on Google. I wrote a step-by-step on <a href="/blog/how-do-i-set-up-google-search-console-for-my-small-business-website/">setting up Search Console for your website</a>.</p>

<h2>What you can do to speed things up</h2>
<ul>
<li><strong>Submit a sitemap.</strong> Google says a sitemap is optional, but it's a major way Google finds pages and is especially useful after a site launch. Many sites generate one automatically.</li>
<li><strong>Request indexing for your key pages.</strong> In Search Console, the URL Inspection tool lets you request indexing for individual URLs. Google notes that a request doesn't guarantee a page will appear, and there's a daily limit.</li>
<li><strong>Don't spam the button.</strong> Google says requesting a recrawl multiple times for the same URL won't get it crawled any faster. It describes crawling as taking "anywhere from a few days to a few weeks."</li>
<li><strong>Get linked from somewhere real.</strong> Because Google mostly finds pages through links, add your website address to your Google Business Profile, your social accounts and any local directories you belong to.</li>
</ul>

<h2>Common reasons a site isn't showing up</h2>
<ul>
<li><strong>It's still early.</strong> The most common reason. Give it a couple of weeks before worrying.</li>
<li><strong>It's blocked from search.</strong> A "noindex" setting is often left on while a site is being built. Google's documentation says a robots.txt file isn't a way to keep pages out of Google, and that noindex or password protection is the right tool, so check which one your site uses and make sure none of it was left on by mistake.</li>
<li><strong>You've searched for the wrong thing.</strong> Searching your business name is the easy test. Searching "plumber near me" is a ranking question, not an indexing one.</li>
<li><strong>The content is thin.</strong> A single page with a phone number gives Google very little to work with. Separate pages for each service and area you cover give it more to understand.</li>
</ul>
<p>If your site is indexed but your business doesn't appear on the map, that's usually a Google Business Profile issue rather than a website one. My post <a href="/blog/why-isnt-my-business-showing-up-on-google/">Why Isn't My Business Showing Up on Google?</a> covers that side.</p>

<h2>What to do while you wait</h2>
<p>Use the time to build the things that help you rank later, and that help real people right away:</p>
<ul>
<li>Make sure your name, address and phone number match everywhere they appear.</li>
<li>Write clear pages for each service, with the towns you serve.</li>
<li>Ask happy customers for Google reviews.</li>
<li>Keep your Google Business Profile up to date.</li>
</ul>
<p>The <a href="/blog/local-seo-checklist-small-business-bc/">local SEO checklist for BC businesses</a> is a good place to start. Local SEO is a slow, steady job, not a switch, and anyone who guarantees a number-one ranking by next week is promising something they can't control.</p>

<h2>How FreeSite Company can help</h2>
<p>When I build a site, I set it up so Google can find it, and I'm happy to help you get Search Console connected after launch. The website is free to build and you own the code. Hosting is $9/month for the first three months, then $13/month, or $89/year, month-to-month and cancel any time. You can see the details on the <a href="/plans">plans page</a>, and there's no pressure if you just want to ask a question.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide">Google Search Central: SEO Starter Guide</a></li>
<li><a href="https://support.google.com/webmasters/answer/9012289">Google Search Console Help: URL Inspection tool</a></li>
<li><a href="https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl">Google Search Central: Ask Google to recrawl your URLs</a></li>
<li><a href="https://developers.google.com/search/docs/crawling-indexing/robots/intro">Google Search Central: Robots.txt introduction and guide</a></li>
</ul>
`,
  },
  {
    slug: "my-google-business-profile-was-suspended-what-do-i-do",
    title: "My Google Business Profile Was Suspended: What Now?",
    description:
      "A suspended Google Business Profile can be appealed once. Here's how to check the guidelines, gather matching documents and submit a clean appeal.",
    date: "2026-12-21",
    excerpt:
      "If Google suspended your Business Profile, don't make a new one. Fix what broke the guidelines, gather matching documents and appeal once, carefully.",
    body: `
<p>If your Google Business Profile has been suspended, the way back is an appeal: fix anything that breaks Google's guidelines, then submit the appeal with evidence that your business name and address are real. Google says an appeal can only be submitted once, so it's worth getting it right the first time. And please don't create a new profile for the same business, which Google specifically warns against.</p>
<p>I'm not Google and I can't see inside your account, so I can't promise an outcome or a timeline. What I can do is walk you through what Google's own help pages say.</p>

<h2>Step 1: Work out why it happened</h2>
<p>Google's help page says it may suspend or disable profiles that don't follow its guidelines. Before you appeal, read the guidelines with your profile open beside them. Common trouble spots, according to Google's guidelines:</p>
<ul>
<li><strong>Extra words in the business name.</strong> Taglines, hours, phone numbers, URLs, service descriptions or "near" a landmark don't belong in the name. Google says unnecessary information in the name can result in suspension. Your name should match what's on your signage, stationery and website.</li>
<li><strong>A P.O. box or mailbox address.</strong> Google says P.O. boxes and remote mailboxes aren't acceptable, and virtual offices aren't eligible.</li>
<li><strong>A shown address with no signage.</strong> Businesses that show their address should keep permanent signage with the business name at that location.</li>
<li><strong>A description with links or promotions.</strong> Descriptions can't include links of any kind or promotional pricing.</li>
<li><strong>Duplicates.</strong> Each business should have only one profile.</li>
</ul>
<p>If you work from home or travel to customers, Google generally expects you to hide your address and set a service area. I cover that in <a href="/blog/can-i-hide-my-home-address-on-google-business-profile/">Can I Hide My Home Address on Google Business Profile?</a></p>

<h2>Step 2: Check your Google Account first</h2>
<p>Google says that if your Google Account is restricted, the profiles you manage are suspended too. In that case you appeal the account restriction first, on the restrictions page in your Google Account. Once it's lifted, you appeal the profile.</p>

<h2>Step 3: Gather documents that match</h2>
<p>Google lists these as accepted evidence:</p>
<ul>
<li>Official business registration</li>
<li>A business licence</li>
<li>Tax certificates</li>
<li>A utility bill (electricity, phone, water or internet)</li>
</ul>
<p>The key detail: the business name and address on every document must match what's on your profile. If your licence says one thing and your profile says another, fix the mismatch before you submit. I'd also check that the same name, address and phone number appear on your website, since it all backs up the same story. My <a href="/blog/local-seo-checklist-small-business-bc/">local SEO checklist for BC businesses</a> covers that kind of consistency.</p>

<h2>Step 4: Submit the appeal</h2>
<p>Per Google's instructions:</p>
<ul>
<li>Sign in to the Google Account linked to the profile.</li>
<li>Open the appeals tool, then select the profile and the decision you're appealing. It shows the decision date, the reason, the policy involved and whether the decision can be appealed.</li>
<li>Upload your evidence and explain, plainly, why the profile should be reinstated.</li>
<li>Tick the confirmation box and select Submit appeal.</li>
</ul>
<p>Google emails you the decision. The statuses you may see are Submitted, Approved, Not Approved, Can't be appealed, or Eligible for appeal. Google's page doesn't say how long a review takes, so I won't guess.</p>

<h2>What not to do</h2>
<ul>
<li>Don't open a new profile for the same business while you wait.</li>
<li>Don't submit before everything is attached. The confirmation box says your evidence is complete.</li>
<li>Don't send documents where the name or address doesn't match the profile.</li>
</ul>

<h2>If the appeal is denied</h2>
<p>Google says you may be able to request an additional review, as long as you submit new evidence that wasn't in the original appeal. If the profile is reinstated but something still looks wrong, contact Google Business Profile Help.</p>

<h2>Keep your details consistent</h2>
<p>A suspension is a good reason to tidy up the basics: one business name, one real address (or a service area), and the same details everywhere. Once you're back, my guide to <a href="/blog/how-do-i-verify-my-google-business-profile/">verifying your Google Business Profile</a> is a useful refresher.</p>

<h2>How FreeSite Company can help</h2>
<p>I build custom websites for Canadian small businesses for free. You pay $9/month for the first 3 months, then $13/month, or $89/year, month-to-month, and you can cancel any time. If you'd like your website and business details to match cleanly, with a Google Business Profile set up properly, I'm happy to help. See the <a href="/add-ons/">add-ons</a> for details.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://support.google.com/business/answer/4569145" rel="noopener" target="_blank">Google Business Profile Help: Fix a suspended Business Profile</a></li>
<li><a href="https://support.google.com/business/answer/3038177" rel="noopener" target="_blank">Google Business Profile Help: Guidelines for representing your business</a></li>
</ul>
`,
  },
  {
    slug: "why-does-chrome-say-my-website-is-not-secure",
    title: "Why Does Chrome Say My Website Is \"Not Secure\"?",
    description:
      "Chrome warns people before they open sites without HTTPS. Here's what the \"Not secure\" message means, how to check your site, and how to fix it.",
    date: "2026-12-20",
    excerpt:
      "If Chrome calls your website \"not secure\", your site isn't using HTTPS. Here's how to check, what to ask your web provider, and why it matters for customers.",
    body: `
<p>Chrome says your website is "not secure" because it loads over plain HTTP instead of HTTPS, which means it has no valid security certificate. The fix is to switch the site to HTTPS, and for most small businesses that's a setting your host or web designer can turn on, not a rebuild. It matters because, as of late 2026, Chrome can stop people with a warning before they reach an HTTP site.</p>

<h2>What "not secure" actually means</h2>
<p>HTTPS encrypts the connection between a visitor's browser and your website. Plain HTTP doesn't. If your contact form, booking page or quote request travels over HTTP, anyone sitting between the visitor and your site (on public Wi-Fi, say) could potentially read what's sent.</p>
<p>Google's Chrome help page explains that with its "Always use secure connections" setting on, Chrome can prompt you before you connect to an insecure site, and shows a "Connection is not secure" warning if a site doesn't support HTTPS. It also says that only the site owner can fix this status, by moving the site to HTTPS. A visitor can't do it for you.</p>

<h2>Is the warning new?</h2>
<p>The older "Not secure" label in the address bar has been around for years. What's changed is the timing. Android Authority reported in October 2026 that Chrome turned "Always Use Secure Connections" on by default for all users, so Chrome now warns before opening an HTTP site rather than after. According to that report, you can go back or continue, Chrome asks the first time you visit an HTTP site, and it asks again only if you've stayed away for at least two weeks.</p>
<p>That means a new customer who finds you on Google may see a warning screen before they ever see your logo. Many people will go back and click the next result. Returning customers are less likely to hit it, but new enquiries are exactly the ones you want.</p>

<h2>How to check your own website</h2>
<ul>
<li>Open your site in Chrome and look at the address bar. If it says "Not secure" or shows a warning icon, you have a problem.</li>
<li>Type your address starting with <code>http://</code> (not https). Does it jump to <code>https://</code> automatically? It should.</li>
<li>Click through a few pages, especially the ones with forms. Sometimes the home page is fine but an old image or script still loads over HTTP, which can trigger a warning on that page.</li>
<li>Check your domain with and without <code>www</code>. Both should end up at the same secure address.</li>
</ul>

<h2>Why it happens</h2>
<ul>
<li><strong>No certificate was ever installed.</strong> Older sites, or sites set up by a friend years ago, are the usual culprits.</li>
<li><strong>The certificate expired.</strong> Certificates have an end date. If renewal isn't automatic and nobody remembered, the site flips to a warning overnight.</li>
<li><strong>Mixed content.</strong> The page is on HTTPS, but some images or scripts still point to <code>http://</code> addresses.</li>
<li><strong>A domain mismatch.</strong> The certificate covers one version of your domain (say, without www) but not the other.</li>
</ul>

<h2>How to fix it</h2>
<p>Start by asking whoever hosts your site: "Is HTTPS turned on, and does the certificate renew automatically?" Many hosts offer this at no extra charge. Let's Encrypt, a nonprofit certificate authority, issues free certificates that most major hosts use behind the scenes.</p>
<p>Then work through this short list:</p>
<ul>
<li>Install or enable the certificate for both versions of your domain.</li>
<li>Set up a permanent redirect so every HTTP address goes to its HTTPS version.</li>
<li>Update any links, images and embeds that still use <code>http://</code>.</li>
<li>Update your address in your <a href="/blog/how-do-i-edit-my-google-business-profile/">Google Business Profile</a> and any social profiles so they point to the https version.</li>
<li>If you use Google Search Console, add the https version of your site. My guide to <a href="/blog/how-do-i-set-up-google-search-console-for-my-small-business-website/">setting up Search Console</a> walks through it.</li>
</ul>
<p>One caution I'd raise: a redirect from HTTP to HTTPS is good practice, but it can't promise a visitor never sees a warning, since the first request may still go over HTTP. That's one more reason to make sure your domain setup is clean and everything lives on HTTPS.</p>

<h2>Does HTTPS help with Google rankings?</h2>
<p>I won't promise a ranking boost, because I haven't got a verified figure for one and it's not the reason to do it. The real reasons are simpler: visitors aren't scared off, and any information they send you is protected. Both help you get more enquiries from the traffic you already have.</p>

<h2>Where your domain and host fit in</h2>
<p>Your certificate is tied to your domain name and the place your site is hosted. If those are spread across different companies, renewals are easier to miss. Keeping domain and hosting together makes it simpler. If you're not sure how the pieces fit, read my explainer on the <a href="/blog/whats-the-difference-between-a-domain-name-and-web-hosting/">difference between a domain and hosting</a>, or search for a name on the <a href="/domains">domain search</a>.</p>

<h2>How FreeSite Company can help</h2>
<p>The sites I build are served over HTTPS. If your current site is showing a warning, or you're not sure who looks after it, I'm happy to take a look and tell you what's going on. The website itself is free to build and you own the code. Hosting is $9/month for the first three months, then $13/month, or $89/year, month-to-month and cancel any time. You can see the details on the <a href="/plans">plans page</a>, no pressure.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://support.google.com/chrome/answer/95617">Google Chrome Help: Check if a site's connection is secure</a></li>
<li><a href="https://www.androidauthority.com/google-chrome-https-security-warnings-default-3725570/">Android Authority: Google Chrome now warns users before opening HTTP websites (October 21, 2026)</a></li>
<li><a href="https://letsencrypt.org/">Let's Encrypt</a></li>
</ul>
`,
  },
  {
    slug: "how-do-i-add-services-to-my-google-business-profile",
    title: "How Do I Add Services to My Google Business Profile?",
    description:
      "How to add, price and describe your services on Google Business Profile: the exact steps, what to write, what Google rejects, and how it ties to your website.",
    date: "2026-12-19",
    excerpt:
      "Listing your services on Google helps people see what you do before they call. Here's how to add them, what to put in each one, and what Google rejects.",
    body: `
<p>Sign in to the Google Account that manages your profile, open your Business Profile, choose <strong>Edit services</strong>, tick the services that fit, and save. If yours isn't on the list, choose <strong>Add custom service</strong>. You can also add a description and a price to each one. Here's how to do it well.</p>

<h2>Step by step</h2>
<p>Google's help page gives these steps for adding services:</p>
<ul>
<li>Go to your Business Profile and select <strong>Edit services</strong>.</li>
<li>Select the services you want to add, then save.</li>
<li>To add more later, choose <strong>Add more services</strong>. If something is missing, choose <strong>Add custom service</strong>.</li>
<li>To change one, open <strong>Edit services</strong>, pick it, add details such as a description and price, and save.</li>
<li>To remove one, open it and select <strong>Delete service</strong>.</li>
</ul>
<p>Menu names can shift, so if a button looks different, follow what's on screen. You can also do all of this from the Google Maps app, the same way as <a href="/blog/how-do-i-edit-my-google-business-profile/">other profile edits</a>.</p>

<h2>Is the option available to everyone?</h2>
<p>No. Google says services are available to businesses in certain categories, such as service businesses. If you don't see Edit services, your category may be the reason. Check it against my guide to <a href="/blog/how-do-i-choose-google-business-profile-categories/">choosing your categories</a>, because the categories you pick shape which services Google suggests.</p>

<h2>What to put in each service</h2>
<p>Google lets you group services into categories and add a description and price. Here's how I'd approach it:</p>
<ul>
<li><strong>Use the words customers use.</strong> "Drain unclogging" beats "Residential sanitary solutions".</li>
<li><strong>Keep descriptions short and factual.</strong> One or two sentences: what's included, who it's for, how it works.</li>
<li><strong>Add prices only if they're stable.</strong> A starting-from price is useful, but an out-of-date one is worse than none. Google's page doesn't say which price formats are available, so use what the editor offers.</li>
<li><strong>List everything you actually do.</strong> Customers search for the specific job, not your trade.</li>
</ul>

<h2>What Google will reject</h2>
<p>Google says custom services that violate its policies are automatically rejected. Custom service names shouldn't include profanity, gibberish, personal information, prices or phone numbers. Put the price in the price field, not the name, and don't stuff in city names or keywords.</p>

<h2>Why it's worth ten minutes</h2>
<p>Google says services may be highlighted on your profile when local customers search for them, and in the Google Maps app customers can view them under "Services". I can't promise it moves your ranking, and Google says <a href="https://support.google.com/business/answer/7091" rel="noopener">there's no way to request or pay for a better local ranking</a>. But a profile that clearly lists what you do answers the customer's first question before they call.</p>

<h2>Match your website</h2>
<p>Your services on Google should line up with your website. If your profile lists six services and your site covers two, visitors get confused and so does Google. A good site has a section or page per main service, written in the same plain words. If you're a tradesperson, my posts on <a href="/blog/what-should-a-plumber-website-have/">what a plumber's website should have</a> and <a href="/blog/what-should-a-contractor-website-have/">what a contractor's website should have</a> show how to lay that out, and the <a href="/blog/local-seo-checklist-small-business-bc/">local SEO checklist</a> covers the rest of the profile.</p>

<h2>Common mistakes I see</h2>
<p>A few things trip people up when they first fill this in:</p>
<ul>
<li><strong>Copying a competitor's list word for word.</strong> Your list should describe what you actually offer. If a service isn't something you'd happily book tomorrow, leave it off.</li>
<li><strong>Writing one giant service.</strong> "Home services" tells nobody anything. Split it into the real jobs people ask you about, such as "Water heater installation" or "Hardwood floor refinishing".</li>
<li><strong>Forgetting seasonal work.</strong> If you do snow removal in winter and lawn care in summer, add both and review the list when the season changes. My post on <a href="/blog/how-do-i-handle-google-business-profile-for-a-seasonal-business/">seasonal businesses on Google</a> covers the rest of the profile.</li>
<li><strong>Making promises in the description.</strong> Stick to what's included and how it works. Save the sales pitch for your website, where you have room to explain.</li>
<li><strong>Setting it and forgetting it.</strong> Prices change, services come and go. Put a reminder in your calendar to look at it every few months.</li>
</ul>
<p>It's also worth looking at your profile as a customer would. Search your business name on your phone, scroll to the services, and ask: would a stranger understand what I do and roughly what it involves? If not, tighten the wording.</p>

<h2>A quick checklist</h2>
<ul>
<li>Confirm your profile is verified and your category is right.</li>
<li>Add every main service with a plain-language name.</li>
<li>Write a short description for each.</li>
<li>Add prices only where you can keep them current.</li>
<li>Match the list to your website's service pages.</li>
<li>Review it every few months, and when you add a new service.</li>
</ul>

<h2>How I can help</h2>
<p>I'm Jeremy, a web designer in Squamish. At FreeSite Company I build small businesses a custom, hand-coded website for free, and it's $9/month if you keep it, month-to-month, cancel any time. I can also set up your Google Business Profile as an add-on (see <a href="/add-ons/">add-ons</a>). No pressure, though: the steps above are free to do yourself.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://support.google.com/business/answer/9455399" rel="noopener">Google Business Profile Help: Manage your services on your Business Profile</a></li>
<li><a href="https://support.google.com/business/answer/7091" rel="noopener">Google Business Profile Help: Tips to improve your local ranking on Google</a></li>
</ul>
`,
  },
  {
    slug: "how-do-i-edit-my-google-business-profile",
    title: "How Do I Edit My Google Business Profile?",
    description:
      "How to change your hours, phone, website, address and more on your Google Business Profile, what Google reviews first, and when you'll need to re-verify.",
    date: "2026-12-18",
    excerpt:
      "Changing your details on Google is quick, but not every edit goes live instantly and a few trigger re-verification. Here's how it works and what to watch for.",
    body: `
<p>Sign in to the Google Account that manages your profile, search for your business name, and select <strong>Edit profile</strong>. Make your changes and save. Google reviews edits before they show publicly, and changing your business name or moving address can require you to verify again. Here's the walk-through, plus the rules I see people trip over.</p>

<h2>How to edit your profile</h2>
<p>There are two ways, and both need the Google Account linked to your profile:</p>
<ul>
<li><strong>On Google Search:</strong> open your Business Profile, choose Edit profile, change what you need, and save.</li>
<li><strong>In the Google Maps app:</strong> open the Business tab, tap Edit profile, make your changes and save.</li>
</ul>
<p>If you haven't verified yet, start with my guide to <a href="/blog/how-do-i-verify-my-google-business-profile/">verifying your Google Business Profile</a>, because Google says your business has to be claimed and verified to appear on Search and Maps.</p>

<h2>Expect a review before changes go live</h2>
<p>Google says it reviews your changes before updating them live on your profile. So don't panic if you edit your hours and the old ones still show for a bit. Check back later rather than making the same edit five times. Google doesn't promise a fixed timeframe, so I won't either.</p>

<h2>What you can change, and the rules for each</h2>
<ul>
<li><strong>Business name:</strong> use the name on your real signage and branding. Changing it after verification may require re-verification.</li>
<li><strong>Categories:</strong> your first one is your primary category. Pick specific categories, not keywords. See <a href="/blog/how-do-i-choose-google-business-profile-categories/">how to choose your categories</a>.</li>
<li><strong>Address:</strong> enter the full, accurate address. If you don't serve customers there, you can hide it (more in <a href="/blog/can-i-hide-my-home-address-on-google-business-profile/">hiding your home address</a>). Moving after verification means verifying again.</li>
<li><strong>Service area:</strong> list the areas you serve as specifically and accurately as you can.</li>
<li><strong>Hours:</strong> set regular hours, special holiday hours, or separate hours for specific features. I cover the holiday side in <a href="/blog/how-do-i-set-holiday-hours-on-google-business-profile/">setting holiday hours</a>.</li>
<li><strong>Phone:</strong> you can add up to two extra numbers (mobile or landline, not fax) and hide your main number.</li>
<li><strong>Website:</strong> enter the full URL including https://, and make sure your site isn't blocking Googlebot.</li>
<li><strong>Social links:</strong> one link per supported platform.</li>
<li><strong>Description:</strong> under 750 characters, no URLs or HTML, and focused on your business rather than promotions or prices. My guide to <a href="/blog/how-do-i-write-a-google-business-profile-description/">writing your description</a> goes deeper.</li>
</ul>
<p>Other sections, such as attributes, photos and videos, opening date, menus or services, products and Q&amp;A, appear depending on your business type and region.</p>

<h2>A sensible order for a big update</h2>
<p>If you're changing several things at once, say after a move or a rebrand, work through them in this order so nothing contradicts anything else:</p>
<ul>
<li>Update your website first, so the new details are live somewhere customers can check.</li>
<li>Edit your name, address and service area on Google, then expect a re-verification request if you moved.</li>
<li>Update your phone, hours and website link.</li>
<li>Refresh your photos so they match the new look or location.</li>
</ul>

<h2>Check the "Collected info" section</h2>
<p>Google also gathers details about your business from around the web. Under Edit profile there's a <strong>Collected info</strong> area where you can see each item, where it came from and when, and delete anything that's inaccurate. It's worth a look every so often, because wrong information there can end up in front of customers.</p>

<h2>Things that commonly go wrong</h2>
<ul>
<li><strong>Stuffing keywords into the name.</strong> "Squamish Best Cheap Plumber" isn't what's on your truck or your sign. Use your real name.</li>
<li><strong>Editing from the wrong account.</strong> If you can't see Edit profile, you're probably signed in to a different Google Account than the one that manages the listing.</li>
<li><strong>A website link that's out of date.</strong> After a redesign or a new domain, update the link on Google too.</li>
<li><strong>Forgetting the profile after a move.</strong> New address, new hours, new phone: update Google the same week you update your website.</li>
<li><strong>Typing promotions into the description.</strong> Google asks you to describe your business, not advertise prices or deals. Posts are the place for those; see <a href="/blog/how-do-i-add-posts-to-my-google-business-profile/">how to add posts</a>.</li>
</ul>

<h2>Keep your website and profile matching</h2>
<p>Customers compare what your profile says with what your website says. If your name, address, phone or hours differ between the two, it creates doubt, and doubt costs calls. My <a href="/blog/local-seo-checklist-small-business-bc/">local SEO checklist</a> lists the other places worth keeping consistent, like Apple Maps, Bing and your social pages.</p>
<p>A quick routine helps: once a quarter, open your profile, your website's contact page and your main social page side by side. Check the name, phone number, address, hours and website link. It takes ten minutes and catches most of the drift that happens over a year of small changes.</p>

<h2>How FreeSite Company can help</h2>
<p>I'm Jeremy, a web designer in Squamish. I build Canadian small businesses a custom, hand-coded website for free, and Google Business Profile setup is one of the <a href="/add-ons/">add-ons</a> I offer, so your profile and website match from day one. If you keep the site it's $9/month (then $13/month after three months, or $89/year), month-to-month, cancel any time. You own the code either way.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://support.google.com/business/answer/3039617" rel="noopener" target="_blank">Google Business Profile Help: Edit your Business Profile</a></li>
</ul>
`,
  },
  {
    slug: "what-photos-should-i-add-to-my-google-business-profile",
    title: "What Photos Should I Add to My Google Business Profile?",
    description:
      "Which photos to add to your Google Business Profile, Google's file size and resolution rules, the 30-second video limit, and what to avoid so they get approved.",
    date: "2026-12-17",
    excerpt:
      "Photos are one of the easiest ways to make your Google Business Profile look alive. Here's what to upload, what Google requires, and what to skip.",
    body: `
<p>Add a clear logo, a cover photo that best represents your business, an exterior shot so people can recognize the place, and real photos of your products, services and work. Google accepts JPG or PNG files between 10 KB and 5 MB, recommends 720 x 720 pixels, and wants photos that are in focus, well lit and true to reality. Here's how I'd go about it.</p>

<h2>Google's technical requirements</h2>
<p>These come from Google's own Business Profile help page, so check it if you want to be sure nothing has changed:</p>
<ul>
<li><strong>Format:</strong> JPG or PNG.</li>
<li><strong>File size:</strong> 10 KB to 5 MB.</li>
<li><strong>Resolution:</strong> 720 pixels tall by 720 wide is recommended. The minimum is 250 by 250.</li>
<li><strong>Quality:</strong> in focus, well lit, and without heavy edits or excessive filters. Google says images should represent reality.</li>
<li><strong>Video:</strong> up to 30 seconds, up to 75 MB, 720p or higher.</li>
</ul>

<h2>The photos worth adding first</h2>
<h3>1. Your logo</h3>
<p>Google uses your logo to help customers recognize your business. Use a clean, square version that still reads when it's small.</p>

<h3>2. A cover photo</h3>
<p>This is meant to be the image that best represents your business. Choose one that shows what you actually do: a finished job, a busy dining room, a bike on the stand. Keep in mind that Google says the cover photo may not always be the first image people see, so every photo you upload should be one you're happy with.</p>

<h3>3. An exterior photo</h3>
<p>Google recommends an exterior shot because it helps customers recognize your business when they show up. If you work from home or travel to customers, skip the house itself. Use a photo of your van, your signage or your work instead. If you're worried about showing your address, my post on <a href="/blog/can-i-hide-my-home-address-on-google-business-profile/">hiding your home address on Google</a> explains your options.</p>

<h3>4. Products, services and your work</h3>
<p>Google lists storefront, products and services as things to show. For a trades business that means finished jobs. For a restaurant, the food and the room. For a clinic or studio, the space and the treatment rooms. Real photos beat stock images, and customers can tell the difference.</p>

<h3>5. People</h3>
<p>A friendly photo of you or your team, in uniform or at work, helps a stranger decide to get in touch. Get everyone's permission first.</p>

<h2>What to avoid</h2>
<ul>
<li>Blurry, dark or heavily filtered photos. Google says it may not approve them.</li>
<li>Duplicates. If an upload doesn't appear, check whether you've already added it before trying again.</li>
<li>Anything that breaks Google's content policy.</li>
<li>Photos of customers or their homes without permission.</li>
</ul>
<p>Flagged photos are marked "Not approved" and won't show on Search or Maps.</p>

<h2>How to add them</h2>
<p>On a computer, search for your business name and city on Google Search or Maps, click <strong>Photos</strong>, then <strong>Add photos</strong>, and pick your files. For a logo or cover photo, use <strong>Add a cover photo</strong> or <strong>Add a logo</strong> from the same Photos screen. Two things to know from Google: photos only appear publicly once your profile is verified (see <a href="/blog/how-do-i-verify-my-google-business-profile/">how to verify your profile</a>), and new uploads can take 24 to 48 hours to show up.</p>

<h2>Simple tips for taking them</h2>
<ul>
<li><strong>Use daylight.</strong> Shoot near a window or outdoors in the morning or late afternoon. Dark photos taken under harsh lights rarely look good.</li>
<li><strong>Clean up first.</strong> Clear clutter from counters, dashboards and job sites before you take the picture.</li>
<li><strong>Hold the phone steady.</strong> Wipe the lens, tap to focus, and take a few shots of each subject so you can pick the sharpest.</li>
<li><strong>Show the real thing.</strong> A customer who walks in or opens the door should recognize what they saw online.</li>
<li><strong>Keep videos short.</strong> You only get 30 seconds, so a quick walk through your shop or a time-lapse of a job is plenty.</li>
</ul>
<p>You don't need a fancy camera. A recent phone, a bit of patience and an hour of good light will get you a solid set to start with.</p>

<h2>Keep it fresh</h2>
<p>I'd aim to add a few new photos whenever something changes: a new project, a seasonal menu, a refreshed shop. It tells customers you're open and active, and it's an easy habit to pair with your regular <a href="/blog/how-do-i-add-posts-to-my-google-business-profile/">Google Business Profile posts</a>. Use the same best photos on your website so everything matches. If you need help getting good shots in the first place, I wrote a guide to <a href="/blog/how-do-i-get-good-photos-for-my-small-business-website/">getting good photos for your business website</a>.</p>

<h2>How FreeSite Company can help</h2>
<p>I'm Jeremy, a web designer in Squamish. I build Canadian small businesses a custom, hand-coded website for free, and you only pay if you keep it: $9/month for the first three months, then $13/month, or $89/year, month-to-month, cancel any time. You own the code. If you'd like professional photography or video, or help with Google Business Profile setup, those are available as <a href="/add-ons/">add-ons</a>. No pressure either way. The photo tips above work with any website.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://support.google.com/business/answer/6103862" rel="noopener" target="_blank">Google Business Profile Help: Add photos and videos</a></li>
</ul>
`,
  },
  {
    slug: "how-do-i-add-posts-to-my-google-business-profile",
    title: "How Do I Add Posts to My Google Business Profile?",
    description:
      "Google Business Profile posts let you share updates, offers and events on Search and Maps. Here's how to add one, how long it stays up, and what to avoid.",
    date: "2026-12-16",
    excerpt:
      "Posts are short updates, offers or events that show on your Google profile. Here's how to publish one, how long it stays visible, and the rules to follow.",
    body: `
<p>You add a post from your Business Profile: open <strong>Posts</strong>, choose <strong>Add post</strong>, pick Update, Offer or Event, fill in the details and select <strong>Post</strong>. It takes a few minutes, it's free, and it shows on your profile in Google Search and Maps once it's live. Your profile has to be verified first, because posts from an unverified profile stay pending.</p>

<h2>The three kinds of post</h2>
<p>According to <a href="https://support.google.com/business/answer/7662907" rel="noopener" target="_blank">Google's help page on posts</a>, there are three types:</p>
<ul>
<li><strong>Update:</strong> general news. It can include a description, a photo or video, and an optional button that links to your website so people can book, order or learn more.</li>
<li><strong>Offer:</strong> a sale or deal. It needs a title plus start and end dates and times, and it automatically gets a "View Offer" button. You can add a coupon code, link and terms.</li>
<li><strong>Event:</strong> something happening at your business. It needs a title and start and end dates and times. If you leave the times off, Google shows the event as lasting 24 hours on those dates.</li>
</ul>

<h2>How to add a post, step by step</h2>
<ol>
<li>Go to your Business Profile and select <strong>Posts</strong>, then <strong>Add post</strong>.</li>
<li>Choose Update, Offer or Event.</li>
<li>Add the optional extras, such as a button or coupon code.</li>
<li>Fill in the details. You can schedule a date and time, or set the post to repeat using the "Repeats" dropdown.</li>
<li>Select <strong>Post</strong>. If you manage more than one profile, Google lets you share it to several at once or skip that and post to just one.</li>
</ol>
<p>To change or remove a post later, open Posts, use the More menu on that post and choose Edit or Delete.</p>

<h2>How long does a post stay up?</h2>
<p>Google says posts older than 6 months are archived unless you set a date range. Each post also has a status:</p>
<ul>
<li><strong>Live:</strong> customers can see it on Search and Maps.</li>
<li><strong>Pending:</strong> not visible yet. It may still be processing, or your profile may not be verified. See <a href="/blog/how-do-i-verify-my-google-business-profile/">how to verify your Google Business Profile</a>.</li>
<li><strong>Not approved:</strong> it broke a content policy and customers can't see it.</li>
</ul>

<h2>What not to put in a post</h2>
<p>Google's page asks for a few things:</p>
<ul>
<li>Keep it professional, respectful and family-friendly, with no sexually explicit content or offensive language.</li>
<li>Link only to trusted websites. Links to malware, phishing or pornographic material aren't allowed.</li>
<li>If you're in a regulated industry, you can still post, but not about the regulated products.</li>
<li>Be careful with phone numbers in the description. Google says one may cause a rejection if it can't be verified as connected to your business. Use the button or your profile's phone field instead.</li>
</ul>
<p>Google's page doesn't give character limits or photo sizes, so I won't quote any. If an image looks cropped, try a different one, and check the <a href="https://support.google.com/business/answer/6103862" rel="noopener" target="_blank">photo and video guidelines</a> for the formats Google accepts.</p>

<h2>What's worth posting</h2>
<p>I can't tell you posts will move your ranking, and Google's page doesn't say they do. What they do reliably is make your profile look current to the person who's about to call or visit. A few ideas that suit a local business:</p>
<ul>
<li>A seasonal offer with real dates, such as a winter tune-up or a spring clean-up booking window.</li>
<li>A new service, product or team member, with one clear photo.</li>
<li>An event: a workshop, open house, sale day or pop-up.</li>
<li>A heads-up about changed hours. For statutory holidays, though, use your actual holiday hours, covered in <a href="/blog/how-do-i-set-holiday-hours-on-google-business-profile/">this guide</a>.</li>
</ul>
<p>Offers are also the right home for discounts. Google's description guidance says to leave prices and sales out of your business description, so a post is where "20% off this month" belongs.</p>

<h2>Make the button count</h2>
<p>A post button is only useful if the page behind it is. Send people to a page that answers the question the post raised: the booking page for a seasonal special, the service page for a new offering. If you offer <a href="/online-booking-website/">online booking</a>, link straight to it so someone can act in a couple of taps on their phone. A button that lands on a slow or confusing page wastes the click, which is why I'd also look at <a href="/blog/why-is-my-website-slow-on-phones/">why a site feels slow on phones</a>.</p>

<h2>A simple routine</h2>
<p>You don't need to post daily. Once or twice a month is a realistic rhythm for most owners, and the scheduling option lets you write a few in one sitting. Pair it with the habits in the <a href="/blog/local-seo-checklist-small-business-bc/">local SEO checklist for BC</a>: accurate hours, real photos, and replies to reviews.</p>

<h2>How FreeSite Company can help</h2>
<p>If you'd like your Google profile and website to say the same thing, I can help with <a href="/add-ons/">Google Business Profile setup</a> and build you a custom website for free. You only pay if you keep it, on a month-to-month basis you can cancel any time. Have a look at the <a href="/plans">plans</a> if you're curious.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://support.google.com/business/answer/7662907" rel="noopener" target="_blank">Google Business Profile Help: Add posts to your Business Profile</a></li>
<li><a href="https://support.google.com/business/answer/6103862" rel="noopener" target="_blank">Google Business Profile Help: Add photos and videos</a></li>
</ul>
`,
  },
  {
    slug: "whats-the-difference-between-a-domain-name-and-web-hosting",
    title: "Domain Name vs Web Hosting: What's the Difference?",
    description:
      "A domain name is your web address; hosting is where your website lives. Here's how they differ, who should own each, and how to avoid losing your site.",
    date: "2026-12-15",
    excerpt:
      "Your domain is your address and your hosting is the building. Here's how the two fit together, why you should own your domain, and how to avoid losing it.",
    body: `
<p>A <strong>domain name</strong> is your web address, like yourbusiness.ca. <strong>Web hosting</strong> is the computer (server) where your website's files actually live. You need both for a website to work, and they don't have to come from the same company. The one thing I'd insist on: the domain should be registered in your name.</p>

<h2>The simplest way to picture it</h2>
<p>Think of a shop. The domain is the street address. The hosting is the building and the lease. The website itself is everything inside: the shelves, the signs, the products.</p>
<p>When someone types your address into a browser, the domain tells the internet which server to ask, and the host sends back your pages. If either piece is missing, nothing loads.</p>

<h2>What a domain name is</h2>
<p>A domain is something you register, usually through a company called a registrar. According to ICANN, the organization that coordinates the domain system, a registration lasts for a set period, typically between one and ten years, and you need to renew it through your registrar before it expires. If you don't, you can lose it, and ICANN itself can't transfer a lapsed name back to you.</p>
<p>A few practical points:</p>
<ul>
<li><strong>It's rented, not bought outright.</strong> You keep it by renewing it.</li>
<li><strong>Your contact details need to be accurate.</strong> Registrants are expected to keep them current, and expiry reminders go to the email on the record.</li>
<li><strong>The email on the account matters.</strong> If it's an old address you no longer check, you may never see the renewal notice.</li>
</ul>

<h2>What web hosting is</h2>
<p>Hosting is the service that stores your site's files and delivers them to visitors. Good hosting keeps your site online, serves it quickly, and includes security basics like HTTPS. Hosting is where a lot of speed comes from; I cover that in <a href="/blog/why-is-my-website-slow-on-phones/">why websites are slow on phones</a>.</p>
<p>You can change hosts without changing your domain. You point the domain at the new host, and visitors never notice. That flexibility is exactly why the two are separate.</p>

<h2>Where people get caught out</h2>
<p>Most of the horror stories I hear aren't about hosting. They're about the domain:</p>
<ul>
<li><strong>The web designer registered it in their own name.</strong> When the relationship ends, so does your access, and you have to ask permission to use your own business address.</li>
<li><strong>It's tied to a personal email that no longer works.</strong> Renewal notices go nowhere.</li>
<li><strong>Auto-renew is off, or the card on file expired.</strong> The domain quietly lapses.</li>
<li><strong>Nobody knows which company holds it.</strong> A former employee or relative set it up years ago.</li>
</ul>

<h2>How to check what you have</h2>
<ol>
<li>Find out which registrar holds your domain. A public lookup (a "WHOIS" or RDAP search) will usually show the registrar.</li>
<li>Log in to that account. If you can't, start recovering access now, while nothing is urgent.</li>
<li>Confirm the registrant name is you or your business.</li>
<li>Check the expiry date, turn on auto-renew, and make sure the payment card is current.</li>
<li>Put a business email you actually read on the account.</li>
</ol>
<p>If you ever want to change registrars, <a href="/blog/how-do-i-transfer-my-domain-name-to-a-new-provider-canada/">here's how a domain transfer works</a>.</p>

<h2>A quick example</h2>
<p>Say you run a plumbing business in Squamish. You register squamishplumbing.ca and keep it in your own account. Your website sits on a host, and your email runs through a mail service. Three services, one domain tying them together. If you later change web designers, you keep the domain, point it at the new host, and your address, your email and your Google listing all stay exactly as they were.</p>
<p>Now picture the opposite: the designer registered the domain, and you've fallen out. You can't change where it points, can't move your email, and may have to start over with a new address that customers and Google don't recognize. That's why I'd rather you hold the keys yourself.</p>

<h2>Do I need to buy them separately?</h2>
<p>Not necessarily. Many website builders bundle a domain and hosting in one plan, and some include a free domain for the first year with a renewal price after that, so check the renewal price rather than just the first-year one. Prices vary by provider and plan, so compare the full yearly cost.</p>
<p>Bundling is convenient, but make sure you can still log in to the domain account yourself and that you could move the domain later. If you're choosing between extensions, my post on <a href="/blog/should-i-get-a-dot-ca-or-dot-com-domain-for-my-canadian-business/">.ca or .com</a> may help.</p>

<h2>What about email?</h2>
<p>Email at your own domain (you@yourbusiness.ca) is a separate service again, though it uses the same domain. It looks more professional than a free webmail address, and you can set it up without moving your website. I wrote a plain guide on <a href="/blog/how-do-i-get-a-business-email-with-my-own-domain/">getting business email with your own domain</a>.</p>

<h2>How FreeSite Company handles it</h2>
<p>I'm Jeremy, a web designer in Squamish, BC. I build Canadian small businesses a custom, hand-coded website for free, and hosting is part of that. If you keep the site, it's $9/month for the first three months, then $13/month (or $89/year), month-to-month, cancel any time, and you own the code. If you need a domain, you can <a href="/domains">search for one here</a> at $18/year. If you already have one, I'm happy to point it at your new site. No pressure either way.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.icann.org/resources/pages/renew-domain-name-2018-12-07-en">ICANN: Renewing Domain Names</a></li>
<li><a href="https://www.icann.org/resources/pages/whois-data-accuracy-2017-06-20-en">ICANN: WHOIS Data and Accuracy</a></li>
</ul>
`,
  },
  {
    slug: "how-do-i-set-up-google-search-console-for-my-small-business-website",
    title: "How Do I Set Up Google Search Console for My Website?",
    description:
      "Google Search Console is free and shows whether Google can find your pages and what people search to reach you. Here's how to set it up and what to check.",
    date: "2026-12-14",
    excerpt:
      "Google Search Console is a free tool that shows whether Google can find your website and which searches bring people to it. Here's how to set it up in about ten minutes.",
    body: `
<p>To set up Google Search Console, sign in with a Google account, add your website as a property, prove you own it (usually by adding a DNS record or a small tag), then submit your sitemap. It's free, and it's the closest thing you'll get to Google telling you directly how it sees your site. I walk through each step below, in plain language.</p>

<h2>What is Google Search Console?</h2>
<p>Google describes Search Console as a free service that helps you monitor, maintain and troubleshoot your site's presence in Google Search results. You don't have to sign up to appear in Google, but it helps you understand how Google sees your site. According to Google, it can:</p>
<ul>
<li>Check whether Google can find and crawl your site.</li>
<li>Surface indexing problems and let you request that new or updated pages be indexed.</li>
<li>Show how often your site appears in search, which searches bring it up and how often people click through.</li>
<li>Send alerts about indexing, spam or other issues.</li>
<li>Show which sites link to yours.</li>
</ul>
<p>If you've ever wondered whether your site is even in Google, this is where you find out. It pairs well with my post on <a href="/blog/why-isnt-my-business-showing-up-on-google/">why your business might not be showing up on Google</a>.</p>

<h2>Step 1: Add your website as a property</h2>
<p>Go to Search Console and sign in with the Google account you want to own the data. Use a business account you'll keep long term, not a staff member's personal one. Search Console offers two kinds of property:</p>
<ul>
<li><strong>Domain property:</strong> covers your whole domain, including every subdomain and both http and https.</li>
<li><strong>URL-prefix property:</strong> covers only the exact address you enter, such as https://www.yourbusiness.ca/.</li>
</ul>
<p>If you own your domain and can reach its DNS settings, the Domain property is the tidier choice. If you can't, a URL-prefix property is fine.</p>

<h2>Step 2: Prove you own the site</h2>
<p>Google needs to confirm the site is yours. Per Google's verification guide, the methods are:</p>
<ul>
<li><strong>DNS record (through your domain provider):</strong> the only way to verify a Domain property. It also works for URL-prefix properties.</li>
<li><strong>HTML file upload:</strong> URL-prefix only.</li>
<li><strong>HTML tag:</strong> a small line of code added to your home page. URL-prefix only.</li>
<li><strong>Google Analytics or Google Tag Manager:</strong> URL-prefix only, and you need edit or publish rights on that account or container.</li>
</ul>
<p>Google doesn't pick one best method for everyone. Choose the simplest one you can actually do. If your domain is registered somewhere you can log in, the DNS record is a one-time job: Google gives you a line of text to paste into a DNS record, and you can leave it there. If you can't log in to your domain account, sort that out first. My guide on <a href="/blog/how-do-i-transfer-my-domain-name-to-a-new-provider-canada/">moving a domain to a new provider</a> covers the basics of keeping control of your own domain.</p>

<h2>Step 3: Submit your sitemap</h2>
<p>A sitemap is a file listing the pages on your site. Google's documentation is clear that it isn't required, and that submitting one is "merely a hint" and doesn't guarantee Google will use it to crawl your URLs. It's still a tidy way to point Google at your pages. In Search Console, open the Sitemaps report, enter your sitemap address (often /sitemap.xml) and submit. You can also list it in your robots.txt file.</p>

<h2>Step 4: Check whether your key pages are in Google</h2>
<p>Use the URL Inspection tool, paste in the full address of your home page and your main service pages, and read the result. It tells you how Google discovered the page, when it was last crawled and whether it's eligible to appear in search. Google is careful to say that "on Google" means <em>eligible</em> to appear, not guaranteed to rank.</p>
<p>If a page is new or you've just changed it, you can click <strong>Request indexing</strong>. A few honest caveats from Google's own help page:</p>
<ul>
<li>Indexing usually takes about a day but can take much longer, and Google also mentions a week or two.</li>
<li>Requesting indexing doesn't guarantee the page will show up.</li>
<li>You can't request indexing for a page the live test shows as non-indexable.</li>
<li>There are daily limits on requests per property, so don't spam it.</li>
</ul>

<h2>Step 5: Look at the Performance report</h2>
<p>After a few days or weeks of data, the Performance report shows the searches that brought your site up, how many times you appeared, how many people clicked and which pages they landed on. For a small business, three things are worth a look:</p>
<ul>
<li><strong>Searches with your business name:</strong> people already looking for you.</li>
<li><strong>Searches with a service and a town:</strong> "roofing Pemberton", "yoga Squamish". If you appear but nobody clicks, your page title may need work.</li>
<li><strong>Pages with no impressions:</strong> a service page nobody sees may need more helpful text or a link from other pages.</li>
</ul>
<p>Don't obsess over daily ups and downs. Check once a month, note what changed, and fix one thing at a time.</p>

<h2>Search Console and your Google Business Profile</h2>
<p>These are two separate things. Search Console is about your website in regular search results. Your Business Profile is what shows in the map and local listings. You need both, and they should agree on your name, hours and services. If you haven't claimed yours yet, start with <a href="/blog/how-do-i-verify-my-google-business-profile/">how to verify your Google Business Profile</a>.</p>

<h2>What if I don't want to do this myself?</h2>
<p>That's completely reasonable. It's a ten-minute job once you have access to your domain, but the access part trips people up. If you're a FreeSite Company client, I build your site with a sitemap and clean page titles already in place, and I'm happy to help you get Search Console connected. You can see <a href="/plans">how the free website works</a>: you pay $9/month for the first 3 months, then $13/month (or $89/year), it's month-to-month, cancel any time, and you own the code. If you need a domain of your own first, you can <a href="/domains">search for one here</a> ($18/year).</p>

<h2>Sources</h2>
<ul>
<li><a href="https://support.google.com/webmasters/answer/9128668">Google: About Search Console</a></li>
<li><a href="https://support.google.com/webmasters/answer/9008080">Google: Verify your site ownership</a></li>
<li><a href="https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap">Google Search Central: Build and submit a sitemap</a></li>
<li><a href="https://support.google.com/webmasters/answer/9012289">Google: URL Inspection tool</a></li>
</ul>
`,
  },
  {
    slug: "how-does-google-decide-who-shows-up-near-me-searches",
    title: "How Does Google Decide Who Shows Up in \"Near Me\" Searches?",
    description:
      "Google ranks local results by relevance, distance and prominence. Here's what each means, what you can improve for free, and why you can't pay for a top spot.",
    date: "2026-12-13",
    excerpt:
      "Google picks \"near me\" results using relevance, distance and prominence. Here's what each one means and what a small business can actually do about it.",
    body: `
<p>Google decides who shows up in "near me" searches using three main things: <strong>relevance</strong> (how well your profile matches what the person typed), <strong>distance</strong> (how far you are from them) and <strong>prominence</strong> (how well known you are). That's straight from Google's own help page. You can't change where the searcher is standing, but you can improve the other two, and none of it costs money.</p>

<h2>Can I pay to rank higher in the map results?</h2>
<p>No. Google says plainly that there's no way to request or pay for a better local ranking. Ads are a separate thing and are labelled as ads. If anyone offers to "guarantee" you a top spot in the free map results for a fee, be sceptical.</p>

<h2>1. Relevance: does your profile match the search?</h2>
<p>Relevance is how well your Business Profile matches what someone is searching for. Google says that complete, detailed information helps it understand your business and match you to the right searches. In practice that means:</p>
<ul>
<li>Choosing the most specific primary category you can. I walk through that in <a href="/blog/how-do-i-choose-google-business-profile-categories/">How Do I Choose Google Business Profile Categories?</a></li>
<li>Filling in your hours, address or service area, phone number, services and attributes.</li>
<li>Writing a clear description of what you actually do.</li>
</ul>
<p>Your website supports this too. If your site has a page for each service and says plainly which towns you serve, there's no guesswork about what you do and where.</p>

<h2>2. Distance: why a business farther away can still beat you</h2>
<p>Distance is how far each business is from the person searching. If they haven't shared their location, Google uses what it knows about where they probably are. Someone standing in downtown Squamish will see different results from someone searching in Whistler, even for the exact same words.</p>
<p>Distance is the one factor you mostly can't influence, and it explains a lot of frustration. A competitor with a shop closer to the searcher can show up above you for that one search. The fix isn't to fight it. Be the best match for the searches that happen near you, and make sure your profile covers the areas you really serve. If you travel to customers, see <a href="/blog/can-i-hide-my-home-address-on-google-business-profile/">Can I Hide My Home Address on Google Business Profile?</a> for how service areas work.</p>
<p>One thing not to do: don't move your pin or invent an address in a bigger town to look closer. Your listing has to reflect a real location or a real service area, and misleading details can get a profile suspended.</p>

<h2>3. Prominence: how well known you are</h2>
<p>Prominence means how well known a business is. Google says it also considers links from other websites, and that review count and ratings factor into local ranking. More reviews and positive ratings can help your local ranking, and replying to reviews shows customers you value their feedback.</p>
<p>That gives you a short list of things to do:</p>
<ul>
<li><strong>Ask for reviews</strong> after a good job, with your Google review link. My guide on <a href="/blog/how-do-i-get-more-google-reviews-for-my-small-business/">getting more Google reviews</a> has wording you can borrow.</li>
<li><strong>Reply to every review</strong>, including the bad ones. See <a href="/blog/how-do-i-respond-to-a-bad-google-review-small-business/">how to respond to a bad review</a>.</li>
<li><strong>Get mentioned by real local sources</strong>, like your chamber of commerce, local events you sponsor and suppliers who list their stockists.</li>
<li><strong>Have a website that links back and forth</strong> with your profile, so Google can see they belong together.</li>
</ul>

<h2>A realistic way to think about it</h2>
<p>Nobody outside Google knows the exact weighting of these factors, and it can change, so be wary of anyone who claims to. What you can count on is the principle: be complete, be accurate, be easy to match to a search, and be a business real people talk about.</p>
<p>A simple monthly routine covers most of it:</p>
<ul>
<li>Check your hours and any holiday or seasonal changes.</li>
<li>Add a few new photos.</li>
<li>Reply to any new reviews.</li>
<li>Look at the search terms people use to find you in your profile's performance numbers, and make sure your website mentions them naturally.</li>
</ul>
<p>For the full setup list, my <a href="/blog/local-seo-checklist-small-business-bc/">local SEO checklist for BC businesses</a> goes step by step.</p>

<h2>Common reasons a business doesn't show up</h2>
<ul>
<li>The profile isn't verified, or it was suspended. Start with <a href="/blog/why-isnt-my-business-showing-up-on-google/">Why Isn't My Business Showing Up on Google?</a></li>
<li>A very general category, so Google can't tell which searches you fit.</li>
<li>Thin or inconsistent information, like a missing phone number or old hours.</li>
<li>Few or no reviews compared with nearby competitors.</li>
</ul>

<h2>How FreeSite Company can help</h2>
<p>I'm Jeremy, a web designer in Squamish. I build Canadian small businesses a custom, hand-coded website for free, with clear service pages, your service area spelled out and a fast mobile experience that lines up with your Google Business Profile. You see it finished before you pay anything. If you keep it, it's $9/month (then $13/month after three months, or $89/year), month-to-month, cancel any time, and you own the code. I can also help set up your Google Business Profile as an add-on; the options are on the <a href="/add-ons/">add-ons page</a>.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://support.google.com/business/answer/7091" rel="noopener" target="_blank">Google Business Profile Help: Tips to improve your local ranking on Google</a></li>
</ul>
`,
  },
  {
    slug: "how-do-i-choose-google-business-profile-categories",
    title: "How Do I Choose Google Business Profile Categories?",
    description:
      "Pick one specific primary category, add only a few extras, and keep them honest. Here's how to choose and change your Google Business Profile categories.",
    date: "2026-12-12",
    excerpt:
      "Your categories help decide which searches you show up for. Here's how to pick the right primary category, how many extras to add, and how to change them.",
    body: `
<p>Choose the most specific primary category that describes your main business, then add only a few extra categories for services you genuinely offer. Google's advice is to pick the closest fit, and its own example is choosing "Nail salon" instead of "Salon". You can't invent your own category, and Google says the categories you choose affect your local ranking.</p>

<h2>Why categories matter</h2>
<p>When someone searches "plumber near me" or "yoga studio in Squamish", Google has to decide which businesses match. Google's help page says the categories you select affect your local ranking, and it lists relevance as one of the factors, along with distance and prominence. Your categories are one of the clearest signals you give about what you do. They can also decide which extra features show up on your profile, like booking or menu buttons, because those options depend on your business type.</p>

<h2>Step 1: Pick the primary category</h2>
<p>Google tells you to select the primary category that best describes your business. Think about what brings in most of your customers, not everything you could do. A few rules of thumb:</p>
<ul>
<li><strong>Go specific.</strong> "Kitchen remodeler" tells Google more than "Contractor". "Italian restaurant" says more than "Restaurant".</li>
<li><strong>Use a general category only if nothing specific fits.</strong> Google's guidance is to use a more general option when there isn't a specific one.</li>
<li><strong>Pick from the list.</strong> You choose from Google's categories as you type. You can't create your own, so try a few different words to find the closest one.</li>
</ul>

<h2>Step 2: Add a few extra categories</h2>
<p>Additional categories are for other things you really do. Google's page doesn't give a maximum number, but it says not to select a category for every product or service. Its example is a grocery store with a bakery and a deli: the primary category is "Grocery store", with "Bakery" and "Deli" added as extras.</p>
<p>For a small business, that usually means two or three extras at most. A hair salon might add "Barber shop" if it offers cuts for men. A landscaper might add "Snow removal service" if they plow in winter. If you only did it once, or you'd turn the job down, leave it off.</p>

<h2>A quick example</h2>
<p>Say you run a small shop in Squamish that mostly repairs bikes but also sells a few accessories. Your customers are searching for repairs, so your primary category should reflect that, such as a bicycle repair shop if Google offers one that fits. A bike shop or bicycle store could be a reasonable extra if you also sell. You wouldn't add categories for every brand of helmet you stock. The test is simple: would a customer searching for that category be happy to find you? If not, skip it.</p>
<p>Categories are also worth checking after a big change, like adding a new service line, moving from mobile work to a storefront, or dropping something you no longer offer. Five minutes of editing keeps your profile honest and your search visibility pointed at the work you want.</p>

<h2>Don't borrow categories from someone else</h2>
<p>Google says a separately owned and operated department inside your location should have its own Business Profile, and you shouldn't add its categories to yours. Its example is a health club with an independently run café: the café gets its own profile with "Café" as the primary category. The same goes for a business renting space inside yours.</p>

<h2>How to change your categories</h2>
<p>Following <a href="https://support.google.com/business/answer/7249669?hl=en" rel="noopener" target="_blank">Google's help page on categories</a>:</p>
<ul>
<li>Open your Business Profile and select Edit profile.</li>
<li>Next to "Business category", select Edit and choose a new primary category.</li>
<li>To add one, select Add another category and pick it from the list. To remove one, use its Remove icon.</li>
<li>Select Save.</li>
</ul>
<p>Google also warns that after you add or edit a category, you might be asked to verify your business again. If you haven't confirmed your listing yet, start with <a href="/blog/how-do-i-verify-my-google-business-profile/">how to verify your Google Business Profile</a>, and make your changes once you're verified.</p>

<h2>Keep everything telling the same story</h2>
<p>Categories work best when they match the rest of your online presence. Your <a href="/blog/how-do-i-write-a-google-business-profile-description/">profile description</a>, your website pages and your categories should all describe the same services. If your profile says "Kitchen remodeler" and your website never mentions kitchens, you're sending mixed signals. Our <a href="/blog/local-seo-checklist-small-business-bc/">local SEO checklist for BC small businesses</a> covers the other pieces, like consistent name, address and phone details.</p>

<h2>Common mistakes</h2>
<ul>
<li><strong>Stuffing in categories.</strong> More isn't better. Google says to avoid choosing one for every product or service.</li>
<li><strong>Choosing a vague primary.</strong> "Store" or "Service" gives Google little to work with.</li>
<li><strong>Never revisiting them.</strong> If your business shifts from general repairs to mostly one specialty, update your primary category to match.</li>
<li><strong>Changing them constantly.</strong> Since a change can trigger re-verification, make a considered edit rather than testing a new category every week.</li>
</ul>

<h2>How FreeSite Company can help</h2>
<p>I build custom, hand-coded websites for Canadian small businesses for free, and you only pay if you keep the site: $9/month for the first three months, then $13/month, or $89/year, month-to-month, cancel any time. I write each page around the same services your profile lists, and I can help with <a href="/add-ons/">Google Business Profile setup</a> if you'd like a hand. If you're curious, see the <a href="/plans">plans</a>.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://support.google.com/business/answer/7249669?hl=en" rel="noopener" target="_blank">Google Business Profile Help: Edit your business category</a></li>
<li><a href="https://support.google.com/business/answer/7091?hl=en" rel="noopener" target="_blank">Google Business Profile Help: Tips to improve your local ranking</a></li>
</ul>
`,
  },
  {
    slug: "how-do-i-respond-to-a-bad-google-review-small-business",
    title: "How Do I Respond to a Bad Google Review?",
    description:
      "Got a bad Google review? Here's how to reply calmly, when you can report it to Google, and what you can't do, with steps from Google's own help pages.",
    date: "2026-12-11",
    excerpt:
      "A bad review feels awful, but a calm, short reply can win more customers than the review loses. Here's what to say, when to report it, and what's off limits.",
    body: `
<p>Reply publicly, briefly and calmly, within a day or two if you can. Thank them, acknowledge the problem without arguing, and offer to fix it offline. You can't delete a review just because you disagree with it. You can only report it to Google if it breaks Google's content policies, like harassment, spam or someone else's personal information. Never offer anything in exchange for changing or removing a review.</p>

<h2>Why your reply matters more than the review</h2>
<p>A single one-star review rarely sinks a business. What future customers notice is how you handled it. A reply that's polite and specific tells them you take problems seriously. A defensive rant tells them the opposite. You're writing for the next person who reads it, not just the person who left it.</p>

<h2>How to reply to a review</h2>
<p>Per <a href="https://support.google.com/business/answer/3474050?hl=en" rel="noopener" target="_blank">Google's help page on reviews</a>, you reply from your Business Profile by choosing Read reviews, then Reply, typing your response and selecting Reply. Google checks replies against its content policies first, and says this usually takes up to 10 minutes. Once approved, your reply shows publicly under the review as coming from the business, and the reviewer is notified. You can edit or delete your own reply later.</p>

<h2>A simple formula for the reply</h2>
<ul>
<li><strong>Thank them.</strong> "Thanks for letting us know."</li>
<li><strong>Acknowledge it.</strong> "I'm sorry the appointment started 30 minutes late." Apologize for how they felt, without admitting things that aren't true.</li>
<li><strong>Add one fact, if it helps.</strong> Keep it short and neutral. Don't relitigate the whole story.</li>
<li><strong>Move it offline.</strong> "Please call me at the shop so I can make this right."</li>
</ul>
<p>An example: "Thanks for the feedback, Sam. I'm sorry the repair took longer than we quoted. That's on us, and I'd like to hear more. Please call me directly and I'll look into it." That's three sentences, and it makes you look good to everyone reading.</p>

<h2>What not to do in a reply</h2>
<ul>
<li><strong>Don't argue or blame the customer.</strong> Even if you're right, you lose in public.</li>
<li><strong>Don't share private details.</strong> Don't mention their full name, order or personal information in a public reply. Keep specifics for the phone call.</li>
<li><strong>Don't reply while angry.</strong> Wait an hour, then write it.</li>
</ul>

<h2>When you can report a review</h2>
<p>Google says that if you believe a review violates its content policies, you can flag it. According to Google's page on <a href="https://support.google.com/business/answer/4596773?hl=en" rel="noopener" target="_blank">reporting inappropriate reviews</a>, only reviews that break the policies can be removed, and you shouldn't report a review just because you disagree with it. You report from the review itself by selecting Report and choosing the reason. A report can show as pending, or come back as "no policy violation", and there's an option to appeal.</p>
<p>Google's <a href="https://support.google.com/business/answer/2622994?hl=en" rel="noopener" target="_blank">prohibited and restricted content policy</a> covers things like harassment, offensive content, unsubstantiated criminal allegations and posting someone's personal information without consent. A review from a real customer who had a bad experience is generally not something you can have removed, even if you think it's unfair. If you suspect the reviewer never used your business, say so calmly in your reply and report it.</p>

<h2>What's off limits for you</h2>
<p>You can ask customers for genuine reviews, but Google's policy says you can't offer incentives for reviews or for changing or removing negative ones, and you can't discourage critical feedback. No discounts for deleting a review, and no "review gating" where you only ask happy customers. If you want a steady supply of honest reviews so one bad one carries less weight, see <a href="/blog/how-do-i-get-more-google-reviews-for-my-small-business/">how to get more Google reviews</a>.</p>

<h2>Use the review to fix something</h2>
<p>Sometimes the review is right. If three people mention slow replies, that's a process problem. A good way to catch issues before they become reviews is to answer every enquiry quickly; I wrote about that in <a href="/blog/how-do-i-follow-up-with-website-enquiries-small-business/">following up with website enquiries and quotes</a>.</p>

<h2>How FreeSite Company can help</h2>
<p>I build custom, hand-coded websites for Canadian small businesses for free, and you only pay if you keep the site: $9/month for the first three months, then $13/month, or $89/year, month-to-month, cancel any time. A good site gives your best reviews and photos a proper home beyond Google. If that sounds useful, see the <a href="/plans">plans</a> or get in touch.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://support.google.com/business/answer/3474050?hl=en" rel="noopener" target="_blank">Google Business Profile Help: Read and reply to reviews</a></li>
<li><a href="https://support.google.com/business/answer/4596773?hl=en" rel="noopener" target="_blank">Google Business Profile Help: Report inappropriate reviews</a></li>
<li><a href="https://support.google.com/business/answer/2622994?hl=en" rel="noopener" target="_blank">Google Business Profile policy: Prohibited and restricted content</a></li>
</ul>
`,
  },
  {
    slug: "how-do-i-get-good-photos-for-my-small-business-website",
    title: "How Do I Get Good Photos for My Business Website?",
    description:
      "You don't need a big budget for good website photos. Here's what to shoot, how to name and compress the files, and what Google says about photos and alt text.",
    date: "2026-12-10",
    excerpt:
      "Real, sharp photos of your work, your team and your space beat stock images. Here's what to shoot with a phone, how to prepare the files, and when a pro is worth it.",
    body: `
<p>Use your own real photos, shot in good daylight, showing your work, your team and your space. A recent phone is plenty for most small businesses. Then give each file a descriptive name, compress it so it doesn't slow your site down, and add alt text that says what's in the picture. Hire a photographer only for the handful of shots that matter most, like your hero image and team portraits.</p>

<h2>Why real photos beat stock photos</h2>
<p>Customers are trying to decide whether to trust you. A generic photo of smiling people in an office could be any business anywhere. A photo of your truck, your finished deck or your front counter tells them you're real and local. Google asks for the same thing on your Business Profile: its guidelines say photos should be in focus and well lit, and should show reality rather than heavy alterations or excessive filters.</p>

<h2>What to shoot</h2>
<p>Google's own <a href="https://support.google.com/business/answer/6123536?hl=en" rel="noopener" target="_blank">photo tips for Business Profiles</a> are a handy shot list for a website too. They suggest, where they apply to you:</p>
<ul>
<li><strong>Exterior:</strong> at least three, from the directions customers approach, ideally at different times of day.</li>
<li><strong>Interior:</strong> at least three that show what it's like to stand inside as a customer.</li>
<li><strong>Products:</strong> at least three of your most popular items, evenly lit.</li>
<li><strong>Photos at work:</strong> at least three of your team providing your services.</li>
<li><strong>Team:</strong> at least three of management and staff, relaxed and personable.</li>
<li><strong>Food and drink:</strong> at least three of popular items, if you serve them.</li>
</ul>
<p>Those counts are Google's suggestions for Business Profiles, not a rule for your website, but they're a good starting point. For a trade or service business, before-and-after shots of real jobs are often the most persuasive photos you can have. See my checklists for <a href="/blog/what-should-a-contractor-website-have/">contractors</a> and <a href="/blog/what-should-a-landscaper-website-have/">landscapers</a> for how that looks on a page.</p>

<h2>Shooting good photos with a phone</h2>
<ul>
<li><strong>Use daylight.</strong> Near a window or outside in the morning or late afternoon beats any overhead light.</li>
<li><strong>Clean the lens.</strong> A smudged lens is the most common cause of hazy photos.</li>
<li><strong>Tidy the frame.</strong> Move the clutter, the cords and the garbage can before you press the button.</li>
<li><strong>Shoot horizontally</strong> for website banners and vertically for social media, and take a few of each.</li>
<li><strong>Take more than you need.</strong> Pick the best two or three out of every ten.</li>
<li><strong>Get permission</strong> before publishing photos of customers or their homes.</li>
</ul>

<h2>Name your files properly</h2>
<p>Google's <a href="https://developers.google.com/search/docs/appearance/google-images" rel="noopener" target="_blank">image guidance</a> suggests short, descriptive filenames, like a clear name for what's in the picture, rather than generic ones like IMG00023.JPG. So rename <em>IMG_4821.jpg</em> to something like <em>cedar-deck-squamish.jpg</em>.</p>

<h2>Write useful alt text</h2>
<p>Google calls alt text the most important metadata attribute for an image. It's a short description for people using screen readers, and it helps Google understand the picture. Describe what's actually there ("Cedar deck with glass railing at sunset"). Google specifically warns against stuffing keywords into alt text, which makes for a poor experience and can look like spam. For more on this side of things, see <a href="/blog/does-my-small-business-website-need-to-be-accessible-canada/">accessibility on a BC business website</a>.</p>

<h2>Compress before you upload</h2>
<p>Google notes that images are often the largest contributor to page size, so they're worth optimizing for speed while keeping quality high. A photo straight from a phone can be several megabytes, far more than a web page needs. Resize it to the size it will be shown at and compress it, or use a tool that does it for you. If your site feels sluggish on a phone, photos are the first place to look; I go through the rest in <a href="/blog/why-is-my-website-slow-on-phones/">why is my website slow on phones</a>.</p>
<p>Google Search supports JPEG, PNG, WebP, AVIF and other formats, so you're not locked into one. Just make sure the file extension matches the real file type.</p>

<h2>Photos for Google Business Profile</h2>
<p>Google's help page lists JPG or PNG, a file size between 10 KB and 5 MB, and a recommended resolution of 720 by 720 pixels (250 by 250 pixels minimum). Your business has to be verified for photos to appear, so if you haven't done that yet, start with <a href="/blog/how-do-i-verify-my-google-business-profile/">how to verify your Google Business Profile</a>.</p>

<h2>When a professional is worth it</h2>
<ul>
<li>Your homepage hero image and team portraits.</li>
<li>Food, product or interior shots where lighting really matters.</li>
<li>Drone, video or aerial work you can't do yourself.</li>
</ul>
<p>Even then, you don't need a whole day's shoot: a short session for the key images, plus your own phone photos for the rest, is a sensible mix.</p>

<h2>How FreeSite Company can help</h2>
<p>I build your website for free, and you only pay if you keep it: $9/month for the first 3 months, then $13/month, or $89/year, month-to-month, cancel any time. I'll prepare and compress your photos so the site stays fast, and if you'd like help with the pictures themselves, photography and video are available as an <a href="/add-ons/">add-on</a>. Details are on the <a href="/plans">plans page</a>.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://support.google.com/business/answer/6123536?hl=en" rel="noopener" target="_blank">Google Business Profile Help: Tips for business-specific photos</a></li>
<li><a href="https://developers.google.com/search/docs/appearance/google-images" rel="noopener" target="_blank">Google Search Central: Image SEO best practices</a></li>
</ul>
`,
  },
  {
    slug: "how-do-i-add-my-business-to-apple-maps-and-bing",
    title: "How Do I Add My Business to Apple Maps and Bing?",
    description:
      "Google isn't the only place customers find you. Here's how to claim your free listings on Apple Maps and Bing, and why it's worth an hour of your time.",
    date: "2026-12-09",
    excerpt:
      "Apple Business Connect and Bing Places for Business are both free tools that let you claim your listing. Here's how each works and what to have ready.",
    body: `
<p>Claim your business on Apple Business Connect for Apple Maps and on Bing Places for Business for Bing. Both are free, both take about an hour in total, and Bing can copy details from your Google Business Profile so you don't retype everything. Google matters most, but plenty of customers use an iPhone's built-in Maps or Bing without thinking about it, so it's worth being correct there too.</p>

<h2>Why bother if you're already on Google?</h2>
<p>If someone asks Siri for the nearest plumber or taps your street in Apple Maps, they see Apple's data, not Google's. If your hours, phone number or website are missing or out of date there, you can lose a customer without ever knowing it. I'm not claiming these listings will bring a flood of enquiries. They're a free way to make sure the basics are right wherever people look.</p>
<p>If you haven't done Google yet, start there: see <a href="/blog/how-do-i-verify-my-google-business-profile/">how to verify your Google Business Profile</a>. The other two are much quicker once that's done.</p>

<h2>Apple Maps: Apple Business Connect</h2>
<p>Apple describes <a href="https://www.apple.com/uk/newsroom/2023/01/introducing-apple-business-connect/" rel="noopener" target="_blank">Business Connect</a> as a free tool that lets businesses of all sizes claim their place cards and control how key information appears across Apple Maps and other Apple apps.</p>
<p>The process, per Apple:</p>
<ul>
<li>Go to the Business Connect website on a desktop or laptop computer.</li>
<li>Sign in with your existing Apple ID, or create a new one. I'd use one tied to the business rather than a personal account, so access isn't stuck with one person.</li>
<li>Apple verifies your business, then you can claim your location and edit its place card.</li>
</ul>
<p>Apple's announcement doesn't spell out how verification works or how long it takes, so expect to be asked to prove you're connected to the business and give it a few days. Once claimed, you can add a logo and photos and update details like holiday hours.</p>

<h2>Bing: Bing Places for Business</h2>
<p>Microsoft's <a href="https://blogs.bing.com/search/October-2025/Introducing-the-New-Bing-Places-for-Business-Built-for-Business-Owners,-Powered-by-Research" rel="noopener" target="_blank">Bing Places for Business</a> is described as a free online platform for creating and managing listings. In October 2025 Microsoft relaunched it with a faster import flow from Google Business Profile that keeps your name, hours and contact details, and moved the portal to bing.com/forbusiness.</p>
<p>The simple route:</p>
<ul>
<li>Sign in to Bing Places with a Microsoft account.</li>
<li>Choose to import from your Google Business Profile, and allow the connection when prompted.</li>
<li>Review the imported details, fix anything missing, and add photos and your website link.</li>
</ul>
<p>Microsoft says a recommendation tool suggests things like photos, hours, a website link and social links. If a listing for your business already exists, you may need to claim it rather than create a new one, to avoid duplicates.</p>

<h2>What to have ready</h2>
<p>Whichever you use, the key is that your details match everywhere. Before you start, write down the exact version of:</p>
<ul>
<li>Business name, exactly as it appears on your sign and website</li>
<li>Address (or service area, if you travel to customers) and phone number</li>
<li>Hours, including any seasonal or holiday changes</li>
<li>Website address</li>
<li>Your logo and two or three good photos</li>
<li>A short description of what you do and who you serve</li>
</ul>
<p>If you work from home and don't want your address shown, check my post on <a href="/blog/can-i-hide-my-home-address-on-google-business-profile/">hiding a home address on Google</a>, since each platform handles service-area businesses a bit differently.</p>

<h2>Keep it consistent</h2>
<p>The most common problem I see is the same business listed three slightly different ways: "Smith &amp; Sons Plumbing" on one, "Smith and Sons Plumbing Ltd." on another. Pick one version and copy it everywhere. When you change your hours or phone number, update all three listings, plus your website, the same day.</p>
<p>Your website is the anchor for all of this. Every listing links back to it, so it should show the same name, address, phone number and hours, clearly, on a contact page. My <a href="/blog/local-seo-checklist-small-business-bc/">local SEO checklist for BC businesses</a> covers the rest of the basics.</p>

<h2>What I can't promise</h2>
<p>I can't tell you how much traffic you'll get from Apple Maps or Bing; it depends on your area and your customers. What I can say is that the listings are free and the main cost is an hour of your time.</p>

<h2>How FreeSite Company can help</h2>
<p>I'm Jeremy, a web designer in Squamish. I build custom, hand-coded websites for Canadian small businesses for free, and you only pay if you keep it ($9/month for the first 3 months, then $13/month, or $89/year, month-to-month, cancel any time). If you'd like a hand with listings, I offer <a href="/add-ons/">Google Business Profile setup</a> as an add-on, and the <a href="/plans">plans page</a> has the details.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.apple.com/uk/newsroom/2023/01/introducing-apple-business-connect/" rel="noopener" target="_blank">Apple Newsroom: Introducing Apple Business Connect</a></li>
<li><a href="https://blogs.bing.com/search/October-2025/Introducing-the-New-Bing-Places-for-Business-Built-for-Business-Owners,-Powered-by-Research" rel="noopener" target="_blank">Bing Blogs: Introducing the new Bing Places for Business</a></li>
</ul>
`,
  },
  {
    slug: "how-much-does-wix-cost-for-a-small-business-canada",
    title: "How Much Does Wix Cost for a Small Business in Canada?",
    description:
      "Wix paid plans run about $17 to $159 a month on yearly billing. Here's what's included, what costs extra, and how it compares with a free custom build.",
    date: "2026-12-08",
    excerpt:
      "Wix's paid plans start at about $17 a month on yearly billing, but the right plan depends on whether you sell online. Here's what to expect and what else to budget for.",
    body: `
<p>Wix's paid plans currently run from about $17 to $159 a month when you pay for a year upfront, before taxes. Most small businesses without an online store land on the Light plan, and businesses that take payments on their site need Core ($29) or higher. Prices change and vary by plan and region, so treat everything below as approximate and check the checkout page for your own total.</p>

<h2>What the Wix plans cost</h2>
<p>When I checked <a href="https://www.wix.com/blog/wix-premium-plans" rel="noopener" target="_blank">Wix's own guide to its Premium plans</a> in December 2026, it listed these prices per month, for a yearly subscription paid in full at purchase and before tax:</p>
<ul>
<li><strong>Light:</strong> about $17/month. Wix describes it as best for portfolios, blogs and informational sites.</li>
<li><strong>Core:</strong> about $29/month. For small businesses and new online stores.</li>
<li><strong>Business:</strong> about $39/month. For growing ecommerce brands.</li>
<li><strong>Business Elite:</strong> about $159/month. For high-volume businesses.</li>
</ul>
<p>Wix's page doesn't say which currency those figures are in, so I can't tell you they're Canadian dollars. Wix says other subscription periods are available and that the final price, including any taxes, appears on the purchase page before you pay. Older articles use previous plan names like Business Basic, so make sure any comparison you read is recent.</p>

<h2>What's included</h2>
<p>According to Wix, every Premium plan includes hosting, security infrastructure and customer support. A paid plan also lets you connect your own domain and removes Wix ads from your site, which the free plan doesn't. Wix also says paid plans include a free domain for the first year, and that the voucher only works for a new domain registered through Wix.</p>
<p>Wix's guide notes that you can design an online store on the free plan, but you need to upgrade to a paid plan to accept online payments.</p>

<h2>What you still budget for</h2>
<h3>Domain renewal</h3>
<p>The free domain covers the first year only. After that it renews at the registrar's regular rate. If you'd rather keep your domain separate from your website so it's easy to move later, I register domains for $18 a year, and you can <a href="/domains">search for one here</a>.</p>

<h3>Taxes</h3>
<p>Prices exclude applicable taxes. I can't give tax advice, so check the <a href="https://www.canada.ca/en/revenue-agency.html" rel="noopener" target="_blank">Canada Revenue Agency site</a> or ask your accountant how to treat software subscriptions.</p>

<h3>Payment processing</h3>
<p>If you sell online, card payments usually carry processing fees on top of the plan price. Those depend on your payment provider and your plan, so add them to your estimate when you compare options.</p>

<h3>Your time</h3>
<p>A plan gives you the tools, not a finished website. Someone still has to write the pages, choose photos, check the site works well on phones, and add the local details Google uses to understand where you operate. If you're running a business, that time is a real cost. It's worth reading my notes on <a href="/blog/what-pages-does-a-small-business-website-need/">which pages a small business website needs</a> before you start.</p>

<h2>A rough five-year view</h2>
<p>At about $17 a month billed yearly, Light comes to roughly $204 a year, or about $1,020 over five years, before taxes, domain renewals and the time spent building. Core at about $29 a month is roughly $348 a year, or $1,740 over five years.</p>
<p>For comparison, FreeSite Company builds a custom, hand-coded website for free. You pay $9/month for the first 3 months, then $13/month, or $89/year, on a month-to-month basis, so you can cancel any time. Over five years at $89 a year, that's $445. These are different kinds of products: a subscription is a toolkit you use yourself, while I design and code the site for you and you own the code. If you want an online store, the <a href="/add-ons/">Commerce plan is $49/month</a>.</p>

<h2>Which should you pick?</h2>
<p>Wix can be a good fit if you enjoy building and editing your own site, want a drag-and-drop editor, and are comfortable with an ongoing subscription. A done-for-you site suits you better if you'd rather spend your time on customers. A few questions to ask yourself:</p>
<ul>
<li>Do you want to build it yourself, or have someone build it for you?</li>
<li>Will you take payments or bookings on the site?</li>
<li>What will it cost in year two and beyond, not just the first month?</li>
<li>Do you want to own the code and be free to move it later?</li>
</ul>
<p>For more, see <a href="/blog/wix-vs-squarespace-vs-custom-website/">Wix vs Squarespace vs a custom website</a> and <a href="/blog/how-much-does-a-small-business-website-cost-canada/">what a small business website costs in Canada</a>.</p>

<h2>How FreeSite Company can help</h2>
<p>If you're weighing up Wix and curious what a custom site would look like for your business, I'm happy to show you. There's no cost to have it built and no obligation to keep it. Details are on the <a href="/wix-alternative-canada/">Wix alternative page</a> and the <a href="/plans">plans page</a>.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.wix.com/blog/wix-premium-plans" rel="noopener" target="_blank">Wix Premium plans guide</a> (checked December 2026; prices approximate and subject to change)</li>
<li><a href="https://www.canada.ca/en/revenue-agency.html" rel="noopener" target="_blank">Canada Revenue Agency</a></li>
</ul>
`,
  },
  {
    slug: "how-much-does-squarespace-cost-for-a-small-business-canada",
    title: "How Much Does Squarespace Really Cost a Small Business?",
    description:
      "What Squarespace plans cost, what's extra (domains, store fees, taxes) and how it compares with a free custom build. Approximate prices, checked December 2026.",
    date: "2026-12-07",
    excerpt:
      "Squarespace plans start at roughly $19 a month on annual billing, but the real cost depends on your plan, your domain and whether you sell online. Here's the breakdown.",
    body: `
<p>Squarespace plans currently run from about $19 to $99 a month when billed yearly, or about $25 to $139 a month when billed monthly. That's before taxes, your domain after the first year, and any store or payment fees. Prices change and vary by plan, so treat everything below as approximate and check the checkout page for your own total.</p>

<h2>What the plans cost</h2>
<p>When I checked <a href="https://www.squarespace.com/pricing" rel="noopener" target="_blank">Squarespace's pricing page</a> in December 2026, it listed four plans. The page shows two prices per plan; the lower one is the annual-billing rate. The page doesn't name a currency or give Canada-specific totals, so confirm the currency and taxes at checkout.</p>
<ul>
<li><strong>Basic:</strong> about $19/month billed yearly, about $25/month billed monthly</li>
<li><strong>Core:</strong> about $29/month yearly, about $39/month monthly</li>
<li><strong>Plus:</strong> about $49/month yearly, about $65/month monthly</li>
<li><strong>Advanced:</strong> about $99/month yearly, about $139/month monthly</li>
</ul>
<p>Plan names have changed over the years (you may see older articles call them Personal, Business and Commerce), so make sure any comparison you read is recent.</p>

<h2>What's usually extra</h2>
<h3>Your domain</h3>
<p>According to Squarespace, annual plans include one year of free domain registration on eligible domains. After that it renews at the standard rate plus applicable taxes. If you'd rather keep your domain separate from your website, which makes it easier to move later, you can register one on its own. I do that for clients at $18 a year, and you can <a href="/domains">search for a domain here</a>.</p>

<h3>Selling online</h3>
<p>The pricing page lists online store fees of about 2% on Basic and 0% on the higher plans, plus standard card-processing rates (around 2.9% + $0.30 on the lower plans, lower on the higher ones). Selling digital content or memberships carries separate percentage fees on the lower tiers. If you're planning a shop, add your processor's fees to the plan price when you compare.</p>

<h3>Taxes</h3>
<p>GST/HST and other taxes may be added to a subscription depending on where you're billed. I'm not able to give tax advice, so check the official guidance on the <a href="https://www.canada.ca/en/revenue-agency.html" rel="noopener" target="_blank">Canada Revenue Agency site</a> or ask your accountant how to treat business software costs.</p>

<h2>What you still have to do yourself</h2>
<p>A subscription gives you the tools, not the finished site. With any do-it-yourself builder, you or someone you hire still has to:</p>
<ul>
<li>write the pages and pick the photos</li>
<li>set up the layout so it works well on phones</li>
<li>add page titles, descriptions and local details so Google understands where you are</li>
<li>connect your <a href="/blog/how-do-i-get-a-business-email-with-my-own-domain/">business email</a> and your Google Business Profile</li>
</ul>
<p>That's not a knock on Squarespace; plenty of people enjoy building their own site and do it well. But the time you spend is a real cost, especially if you're running a business at the same time.</p>

<h2>A rough five-year comparison</h2>
<p>Take the lowest Squarespace plan at roughly $19 a month billed yearly. That's about $228 a year, or about $1,140 over five years, before taxes and domain renewals, and before any time you spend building the site.</p>
<p>With FreeSite Company, I build a custom, hand-coded site for free. You pay $9 a month for the first 3 months, then $13 a month (or $89 a year), and it's month-to-month, so you can cancel any time. At $89 a year, five years comes to $445. The difference is that these are different kinds of products: a builder subscription gives you a toolkit, while I design and code the site for you, and you own the code. If you want an online store, my <a href="/add-ons/">Commerce plan is $49 a month</a>, which is worth comparing against Squarespace's store plans for your own situation.</p>

<h2>So which should you pick?</h2>
<p>Squarespace can be a good fit if you like designing visually, want to edit everything yourself and don't mind a monthly subscription for a tool. A done-for-you site makes more sense if you'd rather spend your time running the business and want someone to handle the technical side, including local SEO basics.</p>
<ul>
<li>Do you want to build it yourself, or have it built for you?</li>
<li>Will you sell online? If so, add up store and payment fees.</li>
<li>Do you want to own the code and be able to move your site later?</li>
<li>What will you pay in year two and beyond, not just the first month?</li>
</ul>
<p>For a broader look, see my posts on <a href="/blog/wix-vs-squarespace-vs-custom-website/">Wix vs Squarespace vs a custom website</a> and <a href="/blog/how-much-does-a-small-business-website-cost-canada/">what a small business website costs in Canada</a>.</p>

<h2>How FreeSite Company can help</h2>
<p>If you're weighing up Squarespace and want to see what a custom site would look like for your business, I'm happy to show you. There's no cost to have it built and no obligation to keep it. You can see the details on the <a href="/squarespace-alternative-canada/">Squarespace alternative page</a> or the <a href="/plans">plans page</a>.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.squarespace.com/pricing" rel="noopener" target="_blank">Squarespace pricing page</a> (checked December 2026; prices approximate and subject to change)</li>
<li><a href="https://www.canada.ca/en/revenue-agency.html" rel="noopener" target="_blank">Canada Revenue Agency</a></li>
</ul>
`,
  },
  {
    slug: "how-do-i-handle-google-business-profile-for-a-seasonal-business",
    title: "Seasonal Business: What Do I Do on Google in the Off-Season?",
    description:
      "Running a seasonal business in BC? Here's how to show off-season closures on Google Business Profile and your website without losing customers or your listing.",
    date: "2026-12-06",
    excerpt:
      "If your business shuts for the off-season, mark it \"Temporarily closed\" on Google, not \"Permanently closed\", and say the same thing on your website. Here's how to handle both.",
    body: `
<p>If your business closes for the off-season, mark your Google Business Profile as "Temporarily closed" rather than "Permanently closed", and put the same message, with your reopening date, on your website. Google's own help pages say to use "Temporarily closed" for a closure over 7 days, which includes an off-season. Here's how I'd set it up for a Sea-to-Sky business that runs on summer or winter.</p>

<h2>Are seasonal businesses allowed on Google at all?</h2>
<p>Yes. Google's Business Profile guidelines specifically cover seasonal operations. You can use your seasonal hours as your regular hours, and you can say in your business description that you're only open for a specific period of the year. A whitewater rafting company, a ski-rental shop, a farm stand or a patio restaurant can all have a profile.</p>

<h2>Short closure or off-season: which setting?</h2>
<p>Google splits it like this:</p>
<ul>
<li><strong>Closed 7 days or less:</strong> use Special hours. That's the right tool for a long weekend, a staff trip or a holiday. I cover it in <a href="/blog/how-do-i-set-holiday-hours-on-google-business-profile/">how to set holiday hours on Google Business Profile</a>.</li>
<li><strong>Closed more than 7 days, or closed for the off-season:</strong> mark the profile "Temporarily closed".</li>
<li><strong>Gone for good:</strong> only then use "Permanently closed".</li>
</ul>
<p>The reason to avoid "Permanently closed" is simple: people searching your name will assume you've shut down. "Temporarily closed" tells them you're coming back.</p>

<h2>What "Temporarily closed" does to your visibility</h2>
<p>Google says that for broad searches, temporarily closed businesses can rank after open ones, and that the effect depends on things like your business category and the type of search. In plain terms: expect to show up less often for general searches like "bike rental near me" while you're closed, which is fair, since you can't serve anyone. People who search your business name will still find you.</p>
<p>Older advice told seasonal businesses to delete their hours and stay "open" in the off-season. Google's current guidance is the temporary closure option, so I'd skip the old trick.</p>

<h2>When you reopen</h2>
<p>Google says to set your regular business hours again when you reopen. Put a reminder in your calendar for a week before your opening date, because a profile that still says closed on opening weekend costs you real customers. Then check how it looks to the public by searching your business name on your phone.</p>

<h2>Keep your website saying the same thing</h2>
<p>Your Google profile and your website should agree. Nothing frustrates a visitor more than a site that says "Book now" while Google says you're closed. A few things I'd do on the site:</p>
<ul>
<li><strong>Add a clear banner</strong> at the top of the home page: "Closed for the season, reopening May 15."</li>
<li><strong>Keep the site live.</strong> Don't take it down. Your name still gets searched, and people want to see photos, prices and policies before they plan their trip.</li>
<li><strong>Offer a way to stay in touch.</strong> An email sign-up or a "notify me when you open" form turns off-season browsers into opening-day bookings. If you email them, remember consent matters: see <a href="/blog/can-i-email-customers-without-permission-canada-casl/">can I email customers without permission in Canada?</a></li>
<li><strong>Take bookings early.</strong> If you're a guide or operator, <a href="/blog/how-do-i-add-online-booking-to-my-small-business-website/">online booking</a> lets people reserve next season before you're even open. Gift certificates can work the same way for retail and services.</li>
<li><strong>Update your hours in the same sitting.</strong> Change Google and your site together so nothing drifts out of sync.</li>
</ul>

<h2>A two-season business is a different case</h2>
<p>Many Whistler and Squamish businesses run twice a year, with ski in winter and bikes, rafting or hiking in summer. If you stay open all year, you don't need any closure at all. Just update your hours, photos and description for each season, and use the posts and photos on your profile to show what's current. A winter photo on a July listing is a small thing that makes you look out of date.</p>

<h2>A quick off-season checklist</h2>
<ul>
<li>Mark the profile "Temporarily closed" (over 7 days) or set Special hours (7 days or less).</li>
<li>Mention your season dates in your business description.</li>
<li>Add a closure banner and reopening date to your website.</li>
<li>Collect emails or advance bookings for opening day.</li>
<li>Set a reminder to reopen the profile and restore regular hours.</li>
<li>Use the quiet weeks to refresh photos, prices and your <a href="/blog/how-do-i-get-more-google-reviews-for-my-small-business/">review requests</a>.</li>
</ul>

<h2>How FreeSite Company can help</h2>
<p>I'm Jeremy, a web designer in Squamish, and I know how much the calendar shapes a Sea-to-Sky business. I build custom websites for free for Canadian small businesses, including <a href="/free-website-for-tour-operators/">tour operators</a>. You pay $9/month for the first three months, then $13/month (or $89/year), month-to-month, cancel any time, and only if you keep the site. Seasonal banners, hours and booking are easy to keep current, and I can set up your <a href="/add-ons/">Google Business Profile</a> too. If that sounds useful, have a look at the <a href="/plans">plans</a>.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://support.google.com/business/answer/15300196" rel="noopener" target="_blank">Google Business Profile Help: Mark your business as closed</a></li>
<li><a href="https://support.google.com/business/answer/3038177" rel="noopener" target="_blank">Google Business Profile Help: Guidelines for representing your business</a></li>
</ul>
`,
  },
  {
    slug: "how-do-i-transfer-my-domain-name-to-a-new-provider-canada",
    title: "How Do I Transfer My Domain Name to a New Provider?",
    description:
      "How to move a .ca or .com domain to a new registrar: unlock it, get the authorization code, start the transfer, and avoid taking your website or email offline.",
    date: "2026-12-05",
    excerpt:
      "Moving a domain name is a short checklist: unlock it, get the authorization code, start the transfer at the new registrar. Here's the order that keeps your site and email running.",
    body: `
<p>To transfer a domain name, unlock it at your current registrar, ask for the authorization code (sometimes called an EPP code), then give that code to your new registrar and start the transfer there. Do it in that order and keep your DNS settings and email in mind, and your website and email shouldn't go down at all. Here's how I walk people through it.</p>

<h2>First, a quick distinction</h2>
<p>Three different things get called "moving a domain", and mixing them up causes most of the confusion:</p>
<ul>
<li><strong>Changing registrars</strong> means moving where the domain is registered and renewed. That's a <em>transfer</em>, and it's what this post covers.</li>
<li><strong>Changing the owner</strong> (the registrant) means the name belongs to a different person or company. That's a separate update through your registrar.</li>
<li><strong>Changing hosting or your website</strong> means pointing the domain somewhere new. You don't need to transfer the domain for that; you just change its DNS settings.</li>
</ul>
<p>Plenty of business owners don't need to transfer anything. If the only goal is a new website, you can often keep the domain where it is and point it at the new site.</p>

<h2>Before you start: check these five things</h2>
<ul>
<li><strong>Who is the registered owner?</strong> If a past web designer registered the domain in their own name, ask them to change it to yours first. Owning your domain is the single most important thing to confirm.</li>
<li><strong>Is the contact email current?</strong> Authorization codes and confirmation messages go to the email on file. If it's an old address you can't open, update it first.</li>
<li><strong>Is it paid up and not brand new?</strong> ICANN's transfer policy lets a registrar deny a transfer requested within 60 days of a domain's creation, and it requires a 60-day lock after a change of registrant (a registrar may let you opt out of that one). For .ca, CIRA's support pages describe a similar lock on new registrations and on transfers between registrars. Rules can change, so check with your registrar or CIRA if you're inside that window.</li>
<li><strong>Where is your email hosted?</strong> Email at your domain depends on its DNS records. Write down your current records (especially MX records) before anything moves.</li>
<li><strong>Is your renewal date far off?</strong> A transfer of a .com normally adds a year to the registration, but it's wise not to leave it to the last day.</li>
</ul>

<h2>Step by step</h2>
<h3>1. Unlock the domain</h3>
<p>In your current registrar's account, find the domain and turn off the transfer lock (it may be called registrar lock, domain lock or transfer protection).</p>

<h3>2. Get the authorization code</h3>
<p>Ask for the authorization code. ICANN's policy requires registrars to give the domain owner a unique code. For a .ca domain, CIRA says the request should come from the administrative email address in your domain profile, and that the current registrar must provide the code within five calendar days. If it doesn't arrive, CIRA can help.</p>

<h3>3. Copy your DNS records</h3>
<p>Screenshot or export every record: A records (where your website lives), MX records (email), and any TXT records used for email verification. If your new registrar will host your DNS, recreate them there before you transfer.</p>

<h3>4. Start the transfer at the new registrar</h3>
<p>Enter the domain and the code. For a .ca domain, the new registrar must be CIRA-accredited, so check that before you pay anything. Approve any confirmation email that arrives.</p>

<h3>5. Wait for it to complete, then test</h3>
<p>Under ICANN's rules, a .com transfer completes unless the current registrar rejects it within five calendar days, so you can speed things up by approving it at the current registrar when asked. Once it's done, visit your website, send yourself a test email, and turn auto-renew on.</p>

<h2>Common mistakes</h2>
<ul>
<li><strong>Transferring and changing DNS at the same moment.</strong> Change one thing at a time so you know which caused a problem.</li>
<li><strong>Forgetting email.</strong> Email stops if the MX records aren't recreated.</li>
<li><strong>Letting the domain expire mid-transfer.</strong> Renew first if it's close.</li>
<li><strong>Trying to transfer a domain you don't own.</strong> Only the registered owner can authorize it.</li>
</ul>

<h2>What if the old provider won't cooperate?</h2>
<p>For .ca, CIRA's registration rules say a registrar may not transfer or change a domain's registrant because of unpaid fees, and they set the five-day window for providing the code. If you're stuck, contact the registrar in writing, then CIRA. For other domains, ICANN has a complaints process for registrar problems.</p>

<h2>How FreeSite Company can help</h2>
<p>I register domains for clients at $18/year, and you can check whether a name is free with the <a href="/domains">domain search</a>. If you already have one, I'm happy to point it at your new site without transferring it, or to help you move it if that makes sense. Either way, the domain stays yours. My websites are free to build; you pay $9/month for the first three months and then $13/month (or $89/year), month-to-month, cancel any time. See the <a href="/plans">plans</a>, <a href="/add-ons/">add-ons</a> such as email at your domain, or read <a href="/blog/should-i-get-a-dot-ca-or-dot-com-domain-for-my-canadian-business/">.ca vs .com</a> and <a href="/blog/how-do-i-get-a-business-email-with-my-own-domain/">how to get business email with your own domain</a>.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.icann.org/resources/pages/transfer-policy-2016-06-01-en" rel="noopener" target="_blank">ICANN: Transfer Policy</a></li>
<li><a href="https://www.cira.ca/en/how-to-transfer-domains/" rel="noopener" target="_blank">CIRA: How to transfer domains</a></li>
<li><a href="https://www.cira.ca/en/resources/documents/domains/general-registration-rules/" rel="noopener" target="_blank">CIRA: General Registration Rules</a></li>
</ul>
`,
  },
  {
    slug: "how-do-i-write-a-google-business-profile-description",
    title: "How Do I Write a Google Business Profile Description?",
    description:
      "What to put in your Google Business Profile description, the 750-character limit, what Google doesn't allow, and a fill-in-the-blanks template to copy.",
    date: "2026-12-04",
    excerpt:
      "Your Google Business Profile description has a 750-character limit and a few firm rules. Here's what to include, what to leave out, and a template to copy.",
    body: `
<p>Write your Google Business Profile description in plain, specific language: what you do, who you do it for, where, and what makes you different, in 750 characters or fewer. Leave out links, prices and special offers, because Google says those don't belong in this field. Here's how I approach it for the small businesses I work with.</p>

<h2>What Google says about the description</h2>
<p>According to Google's Business Profile help page, the description shows in the "From the business" section of your profile. Google asks you to cover:</p>
<ul>
<li>what you offer</li>
<li>what makes your business special</li>
<li>how long you've been in business</li>
<li>anything else that's helpful for customers to know</li>
</ul>
<p>Google also says not to exceed 750 characters, not to include URLs or HTML code, and to keep the description about your business rather than promotions, prices or sales. Rules can change, so check <a href="https://support.google.com/business/answer/3039617">Google's own help page</a> if the editor ever behaves differently from what I describe here.</p>

<h2>What to put in it</h2>
<p>Think of it as the answer to "why should I pick you?" for someone who has never heard of you. Good descriptions are concrete:</p>
<ul>
<li><strong>What you do, in the words customers use.</strong> "Furnace repair and installation" beats "comprehensive heating solutions".</li>
<li><strong>Where you work.</strong> Name your town and the areas you serve, such as Squamish, Whistler and Pemberton. This is natural, honest information for customers, not keyword stuffing.</li>
<li><strong>How long you've been going</strong> and anything true that builds trust: licences, certifications, family-run, locally owned.</li>
<li><strong>What a customer can expect.</strong> Free quotes, same-week appointments, kid-friendly, wheelchair accessible. Only include what's always true.</li>
</ul>

<h2>What to leave out</h2>
<ul>
<li><strong>Links and web addresses.</strong> Your website has its own field on the profile.</li>
<li><strong>Prices, discounts and sales.</strong> "20% off this month" is the kind of thing Google says to avoid. Use Google Posts or your website for offers instead.</li>
<li><strong>Phone numbers and hours.</strong> They have their own fields, and putting them in the description means one more place to keep up to date.</li>
<li><strong>Capital letters, emoji and gimmicky characters.</strong> Google lists typos and gimmicky characters as low-quality content.</li>
<li><strong>Claims you can't back up.</strong> "Best in BC" invites trouble. "Serving the Sea to Sky corridor since 2012" doesn't.</li>
</ul>

<h2>Put the important part first</h2>
<p>Google doesn't publish how much of your description is visible before a visitor has to tap to read more, and it can differ by device. So I write as if only the first sentence or two will be seen. Lead with what you do and where. Save the details for later in the paragraph.</p>

<h2>A template you can copy</h2>
<p>Fill in the blanks, then trim it until it sounds like you:</p>
<ul>
<li><em>[Business name] is a [type of business] in [town], serving [nearby areas].</em></li>
<li><em>We offer [service 1], [service 2] and [service 3] for [type of customer].</em></li>
<li><em>[One real differentiator: years in business, licence, owner-operated, specialty].</em></li>
<li><em>[One line on what customers can expect: free quotes, appointments, walk-ins welcome].</em></li>
</ul>
<p>A made-up example for a fictional business: "Alder Street Plumbing is a locally owned plumbing company in Squamish, serving Whistler and Pemberton. We handle leaks, hot water tanks, drain clearing and bathroom renovations for homeowners and strata properties. Owner-operated and fully licensed, we give clear, written quotes before any work starts and answer emergency calls day or night." That's under 450 characters and doesn't mention a price, link or promotion.</p>

<h2>Keep it consistent with your website</h2>
<p>Your description, your categories, your services list and your website should all tell the same story. If your profile says you do kitchen renovations and your website never mentions them, customers are confused and so is Google. When I build a site, I use the same plain wording in the profile and on the page, so they match. If you haven't confirmed your listing yet, start with <a href="/blog/how-do-i-verify-my-google-business-profile/">how to verify your Google Business Profile</a>, then work through the <a href="/blog/local-seo-checklist-small-business-bc/">local SEO checklist for BC small businesses</a>.</p>

<h2>A quick check before you save</h2>
<ul>
<li>Would a stranger know what you do after the first sentence?</li>
<li>Is every claim true today, and will it still be true next year?</li>
<li>Have you read it aloud? If it sounds like an ad, rewrite it like you'd explain your work to a new neighbour.</li>
</ul>

<h2>Update it when things change</h2>
<p>You can edit the description any time from your profile. Revisit it when you add a service, move, change your service area or hit a milestone. A description that still talks about last year's plans quietly costs you trust.</p>

<h2>How FreeSite Company can help</h2>
<p>I'm Jeremy, a web designer in Squamish, and I build custom, hand-coded websites for Canadian small businesses for free. If you keep it, it's $9/month for the first three months and $13/month after that (or $89/year), month-to-month, cancel any time, and you own the code. Google Business Profile setup is one of the <a href="/add-ons/">add-ons</a> if you'd rather have someone do it with you. No pressure; the template above is enough to get started on your own.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://support.google.com/business/answer/3039617">Google Business Profile Help: Edit your business information</a></li>
<li><a href="https://support.google.com/business/answer/3038177">Google Business Profile Help: Representing your business on Google</a></li>
</ul>
`,
  },
  {
    slug: "why-isnt-my-business-showing-up-on-google",
    title: "Why Isn't My Business Showing Up on Google?",
    description:
      "Your business isn't showing on Google? Here's how to check if your site is indexed, the common reasons it isn't, and what to fix in your Business Profile.",
    date: "2026-12-03",
    excerpt:
      "New site, no traffic? Here's how to tell whether Google has found you at all, and the usual reasons a small business doesn't show up.",
    body: `
<p>If your business isn't showing up on Google, it's usually one of three things: Google hasn't found or indexed your website yet, something on the site is telling Google to stay away, or your Google Business Profile isn't set up well enough to appear on the map. The first step is working out which one you're dealing with, because the fixes are different.</p>

<h2>Step 1: Check whether Google has your website at all</h2>
<p>Go to Google and search for <code>site:yourdomain.ca</code>, using your own domain. If pages from your site come up, Google has it in its index. If nothing appears, it hasn't been indexed yet. Google notes that this search doesn't always list every indexed page, so treat a few results as a yes, and nothing at all as a prompt to dig further.</p>
<p>For a proper answer, add your site to Google's free Search Console. Its URL Inspection tool shows you whether a specific page is in Google and, if not, why.</p>

<h2>Step 2: Be patient with a brand-new site</h2>
<p>Google says it can take a few weeks to notice a new site or changes to an existing one, and that there's no guarantee any particular site will be added to its index. If your site went live last week, give it time before you panic. Search Console lets you ask Google to look at your most important pages, which can help it along.</p>

<h2>Step 3: Rule out the things that block Google</h2>
<ul>
<li><strong>A "noindex" setting.</strong> This tells Google to leave a page out of search results. Some website builders and WordPress have a "discourage search engines" option that's handy while a site is under construction and easy to forget to switch off at launch.</li>
<li><strong>Nobody links to you.</strong> Google mainly finds pages by following links from pages it already knows. A site with no links pointing at it can be slow to be discovered. Linking to it from your Google Business Profile, social profiles, your chamber of commerce listing and suppliers' sites all help.</li>
<li><strong>Text locked inside images.</strong> If your services are only in a graphic or a PDF, Google has little to read. Put the words on the page as real text.</li>
<li><strong>A login wall or an old holding page.</strong> If visitors, and Google, hit a password page, they can't see your content.</li>
</ul>
<p>A sitemap is optional, but many platforms generate one automatically, and submitting it in Search Console is a tidy way to point Google at your pages.</p>

<h2>Step 4: Check your Google Business Profile, not just your website</h2>
<p>Searches like "electrician near me" mostly show the map and Business Profiles first. If you don't appear there, your website might not be the problem at all. Google says local results are based mainly on relevance, distance and prominence:</p>
<ul>
<li><strong>Relevance:</strong> how well your profile matches the search. Complete, detailed information, and the right categories, help.</li>
<li><strong>Distance:</strong> how far you are from the person searching. You can't change this, but you can make sure your address or service area is accurate.</li>
<li><strong>Prominence:</strong> how well known you are. Reviews, ratings and links from other sites count here.</li>
</ul>
<p>Google is also explicit that you can't pay for a better local ranking. Anyone who promises to buy you the top spot on the map isn't describing how it works.</p>
<p>Make sure you've <a href="/blog/how-do-i-verify-my-google-business-profile/">verified your profile</a>, filled in every field, and started <a href="/blog/how-do-i-get-more-google-reviews-for-my-small-business/">collecting reviews</a>. Our <a href="/blog/local-seo-checklist-small-business-bc/">local SEO checklist</a> walks through the rest.</p>

<h2>Step 5: Search for your business name, then for what you do</h2>
<p>Searching your exact business name and town is a good test of whether Google knows you exist. Showing up for "plumber in Squamish" is a much harder contest and takes longer, because you're competing with every other business that does the same thing. Don't judge your progress on the second search before you've passed the first.</p>

<h2>What about "ranking number one"?</h2>
<p>Google says changes can show up within hours or take months, and to wait a few weeks before judging whether a change helped. Nobody can guarantee a ranking. What you can do is make the site easy to find and read, keep your profile accurate, and earn real reviews.</p>

<h2>How FreeSite Company can help</h2>
<p>I build every site with the technical groundwork in place: real text on every page, a sitemap, local business schema and fast loading, and I'll help line it up with your Google Business Profile. The build is free, and it's $9/month if you keep it (then $13/month after three months, or $89/year), month-to-month, cancel any time. If you need a domain first, you can <a href="/domains">search for one here</a>, or see the <a href="/plans">plans</a>.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://developers.google.com/search/docs/fundamentals/get-on-google" rel="noopener" target="_blank">Google Search Central: Get your website on Google</a></li>
<li><a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" rel="noopener" target="_blank">Google Search Central: SEO Starter Guide</a></li>
<li><a href="https://developers.google.com/search/docs/crawling-indexing/block-indexing" rel="noopener" target="_blank">Google Search Central: Block Search indexing with noindex</a></li>
<li><a href="https://support.google.com/business/answer/7091" rel="noopener" target="_blank">Google Business Profile Help: Improve your local ranking</a></li>
</ul>
`,
  },
  {
    slug: "what-should-a-contractor-website-have",
    title: "What Should a Contractor's Website Have? A Builder's Checklist",
    description:
      "What a contractor, builder or renovator website needs to win quotes: project galleries, a smart quote form, licence details, service areas, reviews and speed.",
    date: "2026-12-02",
    excerpt:
      "Homeowners check out a contractor online before they call. Here's what a builder or renovator's website needs to earn the quote request, and what to skip.",
    body: `
<p>A good contractor's website shows finished projects that look like the job the visitor wants done, proves you're properly licensed and insured, and makes it easy to ask for a quote. Homeowners are choosing someone to spend months in their house, so trust does most of the selling. Here's the checklist I work from when I build a site for a builder or renovator.</p>

<h2>1. A project gallery organized by job type</h2>
<p>Someone planning a kitchen reno wants to see kitchens, not decks. Group your photos by type of work (kitchens, bathrooms, additions, decks, new builds) and show a handful of your best jobs in each group, rather than every photo you've ever taken.</p>
<ul>
<li>Before-and-after pairs are the strongest proof you can show.</li>
<li>Add two or three lines per project: the town, the scope, how long it took.</li>
<li>Ask the homeowner's permission before you post photos of their home.</li>
<li>Name your image files descriptively and write real alt text so Google understands the photos.</li>
</ul>

<h2>2. A quote form that saves you a site visit</h2>
<p>A bare "Contact us" box leads to a lot of back-and-forth. A good quote request form asks the questions you'd ask on the phone:</p>
<ul>
<li>Type of project and which town it's in</li>
<li>Rough timeline, and whether plans or permits already exist</li>
<li>A budget range, if you're comfortable asking for one</li>
<li>Photo uploads of the space</li>
</ul>
<p>Keep it short enough that people finish it. Then make sure the enquiry reaches you immediately and that you reply quickly. How you handle the next step matters as much as the form, and I've written about <a href="/blog/how-do-i-follow-up-with-website-enquiries-small-business/">following up with website enquiries and quotes</a>.</p>

<h2>3. Licences, insurance and warranty, where people can find them</h2>
<p>Nervous homeowners look for credentials before they look at anything else. Give them a clear section (not buried in the footer) covering:</p>
<ul>
<li>Your business licence and trade qualifications</li>
<li>That you carry liability insurance and are registered with WorkSafeBC, if that applies to you</li>
<li>Your workmanship warranty terms, in plain language</li>
<li>Trade association memberships</li>
</ul>
<p>In BC, general contractors building new homes generally need a residential builder licence from BC Housing, and BC Housing runs a public registry where homeowners can look a builder up by licence number, company name or contact name. If that applies to you, show your licence number so people can check it. What you need depends on the type of work you do, so confirm the rules with BC Housing and your regulator rather than relying on a blog post, including mine.</p>

<h2>4. Your service area, spelled out</h2>
<p>List the towns you work in, in real sentences, not a keyword dump. A Squamish builder who also takes projects in Whistler and Pemberton should say exactly that. If you work from home or a yard rather than a storefront, set up your Google Business Profile as a service-area business so you aren't forced to publish your address. I go through that in my <a href="/blog/what-should-a-plumber-website-have/">trades checklist for plumbers</a>, and most of it applies to builders too, and the wider setup is in the <a href="/blog/local-seo-checklist-small-business-bc/">local SEO checklist for BC</a>.</p>

<h2>5. A page for each main service</h2>
<p>People search for "bathroom renovation Squamish" or "deck builder Kelowna", not "general contracting". Give each major service its own page with what's included, how the process works, rough timelines and what affects the price. You don't have to publish fixed prices, but explaining what drives the cost builds trust and filters out poor-fit enquiries.</p>

<h2>6. Reviews and references</h2>
<p>Show a few genuine reviews with the customer's permission and link to your Google profile for the rest. Never invent or buy reviews. Ask for one at the end of each project, when the homeowner is happiest. If you'd like a routine for this, see <a href="/blog/how-do-i-get-more-google-reviews-for-my-small-business/">how to get more Google reviews</a>.</p>

<h2>7. A tap-to-call number on every page</h2>
<p>Plenty of your visitors will be on their phones, and some will be standing in the room they want renovated. Put your number in the header as a tap-to-call link, and state your hours and how quickly you usually reply.</p>

<h2>8. A fast site on a phone</h2>
<p>Project galleries are image-heavy, which is where many sites slow down. Resize photos to the size they're actually shown, use modern image formats and load images lower on the page only when someone scrolls to them.</p>

<h2>What you can skip</h2>
<ul>
<li>Stock photos of generic crews. Your real work is better.</li>
<li>Sliders, autoplay video and pop-ups.</li>
<li>A blog you won't keep up with.</li>
<li>A long company history. A short, honest "about" with a photo of you is plenty.</li>
</ul>

<h2>How FreeSite Company can help</h2>
<p>I'm Jeremy, a web designer in Squamish. I build contractors and builders a custom, hand-coded website for free, with a project gallery, a quote form and your licence details laid out clearly. You see it finished before paying anything, and it's $9/month (then $13/month after three months, or $89/year), month-to-month, cancel any time, only if you keep it. You own the code. There's more on what I build for <a href="/free-website-for-contractors/">contractors and builders</a>, and if you want quotes and follow-ups tracked in one place, a <a href="/website-with-crm/">built-in CRM</a> is available as an add-on.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.bchousing.org/licensing-consumer-services/builder-licensing/become-licensed-residential-builder" rel="noopener" target="_blank">BC Housing: Become a licensed residential builder</a></li>
<li><a href="https://newhomesregistry.bchousing.org/LicenceRegistry/LicenceSearch/" rel="noopener" target="_blank">BC Housing: Registry of licensed residential builders</a></li>
<li><a href="https://support.google.com/business/answer/9157481" rel="noopener" target="_blank">Google Business Profile Help: Service-area businesses</a></li>
</ul>
`,
  },
  {
    slug: "what-should-a-photographer-or-artist-portfolio-website-have",
    title: "What Should a Photographer's Portfolio Website Have?",
    description:
      "What a photographer or artist portfolio website needs: a focused gallery, fast full-quality images, image SEO for Google, clear enquiries and print sales.",
    date: "2026-12-01",
    excerpt:
      "A portfolio site has to show your work at full quality and still load fast. Here's what photographers and artists need so the right clients find them and get in touch.",
    body: `
<p>A photographer's or artist's portfolio website needs a tight selection of your best work, images that look sharp but load quickly, a clear way to enquire or buy, and a few basics so Google can understand what the pictures are. Everything else is decoration. I'm a photographer myself, so this is the checklist I'd give a friend.</p>

<h2>1. Show less, and show your best</h2>
<p>A portfolio isn't an archive. Pick the work you want more of. If you shoot weddings and want more weddings, don't lead with product shots. Organize galleries by project, series or type of client so a visitor can find "their" kind of work in a click or two.</p>
<ul>
<li>10 to 20 strong images per gallery usually beats 100 average ones.</li>
<li>Lead with the work you want to be hired for.</li>
<li>Add a sentence or two to each series: where, for whom, what the brief was.</li>
</ul>

<h2>2. Full-quality images that still load fast</h2>
<p>This is the tension every portfolio faces. Big, crisp images sell your work, but a slow gallery loses people on their phones. A few habits help:</p>
<ul>
<li>Resize to the size actually displayed instead of uploading camera originals.</li>
<li>Use modern formats. Google Search supports BMP, GIF, JPEG, PNG, WebP, SVG and AVIF images, so you aren't stuck with huge JPEGs.</li>
<li>Serve different sizes to different screens with the <code>&lt;picture&gt;</code> element or <code>srcset</code>, and always include a fallback <code>src</code>, as Google's guidance advises.</li>
</ul>
<p>If your current site feels sluggish, read <a href="/blog/why-is-my-website-slow-on-phones/">why websites are slow on phones</a>.</p>

<h2>3. Help Google understand your images</h2>
<p>Google can't see your photo the way a person does, so you tell it what the photo is. Google's image guidelines call alt text "the most important attribute" for giving an image more metadata. Write it like you'd describe the photo to someone on the phone, and don't stuff it with keywords, which Google warns can look like spam.</p>
<ul>
<li><strong>Alt text:</strong> "Bride and groom laughing on the Sea to Sky Gondola summit" is better than "wedding photo" and far better than a list of keywords.</li>
<li><strong>File names:</strong> Google recommends short, descriptive names like <em>my-new-black-kitten.jpg</em> rather than <em>IMG00023.JPG</em>. Rename before you upload.</li>
<li><strong>Nearby text:</strong> a caption or a paragraph about the shoot gives the image context.</li>
<li><strong>Image sitemap:</strong> Google says these can help surface images it might not otherwise find.</li>
</ul>
<p>Alt text also helps visitors who use screen readers. See <a href="/blog/does-my-small-business-website-need-to-be-accessible-canada/">whether your business website needs to be accessible</a>.</p>

<h2>4. A clear way to hire you or buy</h2>
<p>Don't make people hunt. Every gallery page should end with a next step: an enquiry form, a booking link, or a "buy this print" button.</p>
<ul>
<li><strong>Enquiry form:</strong> ask for date, location and a short description of the project. It saves back-and-forth.</li>
<li><strong>Pricing hints:</strong> a "starting at" figure or package overview filters out mismatches. If you prefer not to publish prices, say what influences them.</li>
<li><strong>Print or commission sales:</strong> sell directly on your site, or link to the print lab you already use.</li>
</ul>
<p>Once enquiries come in, the follow-up matters too. Here's <a href="/blog/how-do-i-follow-up-with-website-enquiries-small-business/">how to follow up with enquiries and quotes</a>.</p>

<h2>5. An About page that sounds like you</h2>
<p>Clients hire a person, not a gallery. Include a real photo of yourself, where you're based, who you work with and what it's like to work with you. For local work, mention the towns you cover. People searching for a photographer usually want someone nearby.</p>

<h2>6. A Google Business Profile, if you work with local clients</h2>
<p>Wedding, family, headshot and commercial photographers often get found through Google Maps and local searches. A profile with your service area, a few of your best images and a handful of reviews gives you another way in. Start with <a href="/blog/how-do-i-verify-my-google-business-profile/">verifying your profile</a>, and if you work from home, see <a href="/blog/can-i-hide-my-home-address-on-google-business-profile/">how to hide your home address</a>.</p>

<h2>7. Your own domain and email</h2>
<p>A name like <em>yourname.ca</em> and an address like <em>hello@yourname.ca</em> look more professional than a free web address or a Gmail account on an invoice. You can <a href="/domains">search for a domain</a> to see what's available.</p>

<h2>8. Protect your work, sensibly</h2>
<p>Many photographers add a copyright line in the footer and keep web images at a moderate resolution so they can't easily be printed large. Heavy watermarks can spoil the look, so decide what level of protection suits your work. Be clear about licensing on your site if you license images.</p>

<h2>How FreeSite Company can help</h2>
<p>I build custom, hand-coded <a href="/free-website-for-photographers/">portfolio websites for photographers and artists</a> for free. You see it first, and if you keep it, hosting is $9/month for the first three months, then $13/month, or $89/year, month-to-month, cancel any time, and you own the code. Online print shops, booking and other upgrades are on the <a href="/add-ons/">add-ons page</a>.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://developers.google.com/search/docs/appearance/google-images">Google Search Central: Image SEO best practices</a></li>
</ul>
`,
  },
  {
    slug: "what-should-a-retail-shop-website-have",
    title: "What Should a Retail Shop's Website Have? A Checklist",
    description:
      "What a local retail shop or boutique website needs to bring people through the door: hours, what you carry, parking, products on Google and an optional online store.",
    date: "2026-11-30",
    excerpt:
      "Most people check a shop's website before they visit. Here's what a retail or boutique site needs so they find your hours, your products and your door.",
    body: `
<p>A retail shop's website needs to answer three things fast: are you open, what do you carry, and how do I get there? Get those right on a phone and you'll turn "shops near me" searches into foot traffic. An online store is a bonus, not a requirement. Here's the checklist I use when I build sites for local shops and boutiques.</p>

<h2>1. Hours, address and parking at the top</h2>
<p>This is the most-checked information on any shop site. Put your hours, address, phone number and a map link where nobody has to scroll, and keep them identical to your Google Business Profile. Add a line about parking or the nearest transit stop, because "is it easy to get to?" decides a lot of trips.</p>
<p>Update holiday hours early; here's <a href="/blog/how-do-i-set-holiday-hours-on-google-business-profile/">how to set them on Google</a> so your site and your listing agree.</p>

<h2>2. What you carry, by category and brand</h2>
<p>People search for products, not shop names: "women's rain jackets", "board games", "local ceramics". Give each main category its own page with real photos, the brands you stock and a sentence on why you chose them. A page that says "we carry hiking boots from these brands, and our staff will fit them properly" does more than a vague "quality outdoor gear".</p>
<ul>
<li>Use your own photos, not supplier stock images that every competitor also has.</li>
<li>Show a price range if you're comfortable with it, so people know it's in their budget.</li>
<li>Say what you can special order.</li>
</ul>

<h2>3. Put your products on Google</h2>
<p>You can add products to your Google Business Profile so they appear when someone finds your shop on Search or Maps. According to Google's help page, you do this from your profile under Edit profile, then Products, then Add product. Each one can have a photo, price and description.</p>
<p>If you list items on your website, Google also lets merchants show products for free. Google's Merchant Center help says free product listings are available in Canada and can appear on the Shopping tab. There's no guarantee they'll be shown, and you'll need accurate product data, including shipping settings. If you only sell in store, look at Google's free local listings option for in-store products. It's worth reading Google's current rules before you start.</p>

<h2>4. Events, sales and new arrivals</h2>
<p>A shop is a living thing, and your site should show it. A "What's new" or "Events" section for launches, workshops, sales and seasonal stock gives people a reason to come back and gives Google fresh content to index. Keep it modest: one post a month beats a feed you abandon in February.</p>

<h2>5. An online store, if it suits you</h2>
<p>Not every shop needs to sell online, but it helps if you have products that ship well, a following outside your town, or a slow season. The options are roughly:</p>
<ul>
<li><strong>Click and collect:</strong> customers reserve online and pick up in store. A low-effort start.</li>
<li><strong>A full online store:</strong> products, payments, shipping and inventory. On FreeSite Company this is the Commerce plan at $49/month, built into your own site. See <a href="/ecommerce-website-canada/">ecommerce websites in Canada</a> for how it works.</li>
<li><strong>Keep the platform you have:</strong> if you already run Shopify or Square, I can link or connect it so you aren't starting over.</li>
</ul>
<p>For a cost comparison, read <a href="/blog/how-much-does-it-cost-to-sell-online-canada-shopify-vs-custom-store/">how much it costs to sell online in Canada</a>. Plan prices change, so check each provider's pricing page.</p>

<h2>6. Reviews and local trust</h2>
<p>Shoppers read Google reviews before they visit. Link to your profile from your site, and ask happy customers at the till. We've covered <a href="/blog/how-do-i-get-more-google-reviews-for-my-small-business/">how to get more Google reviews</a> in detail.</p>

<h2>7. Fast, readable, phone-first</h2>
<p>Most people looking for a shop are on their phones, often while walking or driving. Big tap targets, a click-to-call number, readable text and quick-loading images matter more than clever animation. If your site feels slow, see <a href="/blog/why-is-my-website-slow-on-phones/">why sites are slow on phones</a>.</p>

<h2>A simple page list</h2>
<ul>
<li>Home (hours, location, what you're known for)</li>
<li>Shop by category pages</li>
<li>About the shop and the people</li>
<li>Events and news</li>
<li>Contact and directions</li>
</ul>
<p>For more on structure, see <a href="/blog/what-pages-does-a-small-business-website-need/">what pages a small business website needs</a>.</p>

<h2>How FreeSite Company can help</h2>
<p>If you'd like this built for you, I design and hand-code a custom <a href="/free-website-for-retail-shops/">website for retail shops and boutiques</a> for free. You see it first, and if you keep it, hosting is $9/month for the first three months, then $13/month, or $89/year. It's month-to-month, cancel any time, and you own the code. Online stores and other upgrades are on the <a href="/add-ons/">add-ons page</a>.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://support.google.com/business/answer/9934993">Google Business Profile Help: Showcase in-store products on Google Search &amp; Maps</a></li>
<li><a href="https://support.google.com/merchants/answer/13692890">Google Merchant Center Help: Show your products for free on Google</a></li>
<li><a href="https://support.google.com/merchants/answer/9825611">Google Merchant Center Help: Local inventory ads and free local listings overview</a></li>
</ul>
`,
  },
  {
    slug: "what-should-a-massage-physio-clinic-website-have",
    title: "What Should a Massage or Physio Clinic Website Have?",
    description:
      "What a massage, physio or wellness clinic website needs to turn searchers into booked patients: practitioners, services, direct billing, booking and privacy.",
    date: "2026-11-29",
    excerpt:
      "Someone with a sore back wants to know who they'll see, what you treat, whether you direct-bill and how to book. Here's what a clinic website needs, in order.",
    body: `
<p>A massage, physio or wellness clinic website needs to answer four questions quickly: who will I see, what do you treat, do you direct-bill my insurance, and how do I book? If a visitor finds those in under a minute on their phone, they usually book. If they have to hunt, they go to the next clinic in the search results. Here's the checklist I use for clinic sites.</p>

<h2>1. Practitioner pages with real photos</h2>
<p>People choose a practitioner, not just a clinic. Give each person their own page or section with a genuine photo, credentials, areas of focus, and a "book with [name]" button. Keep the bio human: what they like to treat and how a first visit feels. If you have a team, list who is accepting new patients.</p>

<h2>2. A page for each service or condition</h2>
<p>Google matches pages to searches. "Massage therapy" on one catch-all page won't compete with a dedicated page for, say, deep tissue massage, prenatal massage, or physiotherapy for ankle sprains. Give each main service its own page covering what it is, who it helps, what a session involves, how long it takes and what it costs. Write it in plain language, the way a patient would ask about it.</p>

<h2>3. Direct billing and insurance, stated clearly</h2>
<p>For many new patients this is the deciding question. Say which insurers you direct-bill, whether patients need a referral, and what to bring to a first appointment. If rates differ between a 30, 60 and 90-minute session, show them in a simple list. Tax receipts and coverage rules vary, so link to official sources rather than giving advice yourself.</p>

<h2>4. Online booking that fits the software you already use</h2>
<p>If you already run Jane, ClinicSense, Noterro or another system, keep it. The website's job is to put a clear "Book now" button on every page and link or embed that system, so your front desk keeps working the same way. Make sure the button works well on a phone, since that's where most people book. If you'd rather have booking built into your own site, see <a href="/online-booking-website/">online booking websites</a> and <a href="/blog/how-do-i-add-online-booking-to-my-small-business-website/">how to add booking to your site</a>.</p>

<h2>5. Calm, readable design</h2>
<p>Some of your visitors are in pain or stressed. Use readable type, strong contrast, plenty of white space and no flashing banners or autoplay video. Good accessibility is good practice here; see <a href="/blog/does-my-small-business-website-need-to-be-accessible-canada/">whether your site needs to be accessible in BC</a>.</p>

<h2>6. Handle personal information carefully</h2>
<p>Health-related contact forms collect sensitive details. In BC, private businesses are generally covered by the Personal Information Protection Act (PIPA), which requires consent to collect, use or disclose personal information unless the Act permits otherwise. Practically:</p>
<ul>
<li>Don't ask for symptoms or medical history in an open contact form. Ask for a name, phone and preferred time, and collect clinical details inside your secure clinic software.</li>
<li>Add a short note under the form saying how you'll use the information.</li>
<li>Publish a privacy policy; <a href="/blog/do-i-need-a-privacy-policy-on-my-small-business-website-canada/">here's what it should say</a>.</li>
</ul>
<p>Your professional college may add its own rules, so check with them. I'm not a lawyer, and this isn't legal advice.</p>

<h2>7. Check your college's advertising rules</h2>
<p>Regulated professions often have advertising standards covering things like testimonials, claims about results and free offers. For example, the College of Physical Therapists of BC requires advertising to be truthful, accurate and verifiable. Rules differ between physiotherapists, chiropractors, massage therapists and others, and they change, so read your own college's current standard before you publish claims, reviews or a "free first visit". It's much easier to get this right at the start than to rewrite a site later.</p>

<h2>8. Show up in local searches</h2>
<p>"Massage near me" and "physio in Squamish" are answered by the Google map results first, so your Google Business Profile matters as much as your site. <a href="/blog/how-do-i-verify-my-google-business-profile/">Verify it</a>, pick the most specific primary category, keep hours and <a href="/blog/how-do-i-set-holiday-hours-on-google-business-profile/">holiday hours</a> current, and make sure your name, address and phone match your website exactly. The <a href="/blog/local-seo-checklist-small-business-bc/">local SEO checklist for BC</a> covers the rest. Check your college's guidance before you ask patients for reviews.</p>

<h2>How FreeSite Company can help</h2>
<p>I'm Jeremy, a web designer in Squamish, and I build custom, hand-coded websites for Canadian small businesses for free. If you keep it, it's $9/month for the first three months and $13/month after that (or $89/year), month-to-month, cancel any time, and you own the code. Online booking, a CRM, email at your own domain and Google Business Profile setup are available as add-ons. You can see what I put on a <a href="/free-website-for-wellness-clinics/">clinic or wellness practice site</a>, or browse the <a href="/add-ons/">add-ons</a>. No pressure either way.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.oipc.bc.ca/for-private-organizations">Office of the Information and Privacy Commissioner for BC: Private organizations (PIPA)</a></li>
<li><a href="https://collegept.org/standard/advertising-standard">College of Physical Therapists of BC: Advertising standard</a></li>
</ul>
`,
  },
  {
    slug: "what-should-a-gym-or-yoga-studio-website-have",
    title: "What Should a Gym or Yoga Studio Website Have?",
    description:
      "What a gym, yoga or fitness studio website needs to turn visitors into first visits: a live schedule, clear pricing, an intro offer, coaches and local search.",
    date: "2026-11-28",
    excerpt:
      "Someone choosing where to train wants your schedule, your prices and what a first class costs. Here's what a gym or studio website needs, in order of importance.",
    body: `
<p>A gym or yoga studio website needs to answer three questions in the first thirty seconds: what's on and when, what does it cost, and what happens on my first visit? Everything else (the story, the coaches, the photos) supports those answers. Here's the checklist I use when I build sites for gyms and studios.</p>

<h2>1. A schedule that's always current</h2>
<p>A PDF timetable or a screenshot from Instagram goes stale the moment a class changes. If you use a booking platform like Mindbody, Momence or Glofox, embed its schedule right on your site so changes show up automatically. Make sure the schedule is real text on the page, not just an image, so it works on a phone and Google can read it.</p>

<h2>2. A first-visit offer people can't miss</h2>
<p>Most people choosing a studio want to try before they commit. Put your intro deal (a free trial class, a first-week pass, a discounted class pack) near the top of the home page and again at the end of every page. Say exactly what it includes, whether they need to book ahead, and what to bring.</p>

<h2>3. Pricing laid out side by side</h2>
<p>Hiding prices behind "contact us" makes people suspect the worst. Show drop-in, class packs and memberships next to each other, with what each includes. If your terms matter (a minimum commitment, a cancellation notice period, a freeze policy), state them plainly. Honest terms are a selling point.</p>

<h2>4. Answer the nervous-beginner questions</h2>
<p>Many people never walk in because they're worried about looking out of place. A short FAQ or "your first class" page does a lot of work:</p>
<ul>
<li>Do I need experience or my own mat or equipment?</li>
<li>What should I wear, and where do I park?</li>
<li>How big are classes, and is there a beginner option?</li>
<li>Are there change rooms and showers?</li>
<li>What if I need to cancel a booking?</li>
</ul>

<h2>5. Real coaches and real photos</h2>
<p>People pick the instructor as much as the studio. Give each coach a short bio, their style, and a genuine photo. Add photos of the actual space, in decent light, with people in class (with their permission). Compress them so the site still loads quickly; <a href="/blog/why-is-my-website-slow-on-phones/">here's why speed on phones matters</a>. If shooting photos isn't your thing, photography and video are add-ons I offer.</p>

<h2>6. Make joining easy</h2>
<p>Every page should have one obvious next step: book a class, claim the intro offer or call. Put a tap-to-call number and a "Book now" button in the header. If you want bookings, class packs or memberships handled on your own site rather than sending people elsewhere, look at <a href="/online-booking-website/">online booking</a>, and see <a href="/blog/how-do-i-add-online-booking-to-my-small-business-website/">how to add it to your website</a>. Selling merchandise, gift cards or packs online is possible too, as an upgrade.</p>

<h2>7. Show up when people search locally</h2>
<p>Searches like "yoga near me" or "gym in Squamish" are answered with a map of three businesses first, so your Google Business Profile matters as much as your site. Pick the most specific primary category (for example, yoga studio rather than just gym), keep your hours and holiday hours current, add real photos, and make sure your name, address and phone match your website exactly. The <a href="/blog/local-seo-checklist-small-business-bc/">local SEO checklist for BC</a> walks through it, and <a href="/blog/how-do-i-get-more-google-reviews-for-my-small-business/">this guide to getting more reviews</a> helps with the thing members read most. If you haven't yet, <a href="/blog/how-do-i-verify-my-google-business-profile/">verify your profile</a> first.</p>
<p>On your website, mention your town and the neighbourhoods you draw from in plain sentences, and give each main offering (yoga, strength classes, kids' programs, personal training) its own page so Google has a clear match for each search.</p>

<h2>8. Follow up with people who ask</h2>
<p>Someone who fills in a form asking about memberships is warm for a day or two. Reply quickly, and keep a simple record of who asked and when. A <a href="/website-with-crm/">built-in CRM</a> can log every enquiry and remind you to follow up. If you email promotions or newsletters, make sure you have permission first; here are the <a href="/blog/can-i-email-customers-without-permission-canada-casl/">CASL basics</a>.</p>

<h2>How FreeSite Company can help</h2>
<p>I'm Jeremy, a web designer in Squamish, and I build custom, hand-coded websites for Canadian small businesses for free. If you keep it, it's $9/month for the first three months and $13/month after that (or $89/year), month-to-month, cancel any time, and you own the code. Booking, a CRM, a domain and email at your own address, and online sales are available as add-ons. You can see what I put on a <a href="/free-website-for-fitness-studios/">gym or fitness studio site</a>, or browse the <a href="/add-ons/">add-ons</a>. No pressure either way.</p>
`,
  },
  {
    slug: "can-i-hide-my-home-address-on-google-business-profile",
    title: "Can I Hide My Home Address on Google Business Profile?",
    description:
      "Yes, if you travel to customers. How to hide a home address on Google Business Profile, set a service area, and when you should show your address instead.",
    date: "2026-11-27",
    excerpt:
      "If you work from home and go to your customers, Google says to hide your address and list a service area. Here's how that works and when it doesn't apply.",
    body: `
<p>Yes. If you run your business from home and travel to your customers (a plumber, cleaner, landscaper or mobile mechanic, for example), Google's guidelines say you should hide your address from customers and show a service area instead. If customers actually visit you at that address during set hours, that's a different setup. Here's how to tell which one you are.</p>

<h2>Which kind of business are you?</h2>
<p>Google splits businesses into a few types, and your address settings depend on which one fits:</p>
<ul>
<li><strong>Service-area business:</strong> you go to customers and they don't come to you. Google says these businesses should hide their address from customers. Its own example is a plumber who works from a residential address and should clear that address from the profile.</li>
<li><strong>Storefront:</strong> customers visit you at your address during stated hours. The address stays public.</li>
<li><strong>Hybrid:</strong> you have a staffed location and you also travel, like an auto repair shop with a garage and roadside service. Google says these can show the address and also set a service area.</li>
</ul>
<p>The test is simple: could a customer show up at that address during your listed hours and be served by your team? If not, hide it.</p>

<h2>How to hide your address</h2>
<p>The exact menu wording changes from time to time, so check Google's own help pages if something looks different. In general, the steps are:</p>
<ul>
<li>Sign in to the Google account that manages your profile and open your Business Profile.</li>
<li>Choose to edit your profile, then the location section.</li>
<li>Turn off the option to show your business address to customers, and save.</li>
<li>Add the areas you serve (cities, neighbourhoods or postal areas).</li>
</ul>
<p>You'll usually still enter an address when you set the profile up, because Google uses it behind the scenes. Once it's hidden, customers see your service area rather than your street.</p>

<h2>Set a realistic service area</h2>
<p>Google says a service area shouldn't extend farther than about two hours of driving time from where your business is based, though larger areas can make sense for some businesses. List the places you genuinely serve, not every town you'd like to. A Squamish-based business, for instance, would sensibly list Squamish, Whistler and Pemberton before reaching toward Vancouver. If you want to see how a town-focused page looks on a website, here's what I do for <a href="/web-design-squamish/">web design in Squamish</a>.</p>

<h2>What doesn't work</h2>
<p>Hiding a home address is fine. Swapping it for a made-up one isn't. Google says:</p>
<ul>
<li>P.O. boxes and mailboxes at remote locations aren't acceptable.</li>
<li>A virtual office isn't eligible for a Business Profile, and service-area businesses can't list one unless it's staffed during business hours.</li>
<li>If you need to include a suite or mailbox number, the physical street address goes on the first line and the suite or mailbox number on the second.</li>
</ul>
<p>Showing an address you should have hidden, or listing a fake storefront, can get a profile suspended, and a suspended profile means disappearing from the map until it's sorted out.</p>

<h2>A quick example</h2>
<p>Say you're a mobile dog groomer who works out of a van and your home in Squamish. Customers never come to the house, so the address should be hidden and your service area listed. Now say you also rent a small shop where clients drop dogs off on Saturdays, with your name on the door. That's a hybrid: the shop address can show, with a service area for the van. The same person can have either setup, and what matters is what actually happens at the address.</p>
<p>If you're unsure, think about what a customer would experience if they went to the address on your profile. A closed door at your house is a sign it should be hidden. A staffed counter during your listed hours is a sign it can stay.</p>

<h2>Keep your website consistent</h2>
<p>Whatever you decide, your website should say the same thing as your profile. If you've hidden your home address on Google, don't print it in your website footer or contact page. Show your service area, a phone number and a contact form instead. Matching details across your profile and site also help people trust you, and I list the other pieces in my <a href="/blog/local-seo-checklist-small-business-bc/">local SEO checklist for BC</a>. If you haven't confirmed the profile yet, start with <a href="/blog/how-do-i-verify-my-google-business-profile/">how to verify your Google Business Profile</a>.</p>
<p>It also helps to have a page for each main service and area you cover, so a visitor who finds you through the map lands on something relevant. For trades, my <a href="/blog/what-should-a-plumber-website-have/">plumber website checklist</a> shows the idea in practice.</p>

<h2>How FreeSite Company can help</h2>
<p>I'm Jeremy, a web designer in Squamish. I build Canadian small businesses a custom, hand-coded website for free, and you pay $9/month (then $13/month after three months, or $89/year) only if you keep it, month-to-month, cancel any time. You own the code. Google Business Profile setup is one of my <a href="/add-ons/">add-ons</a> if you'd like help with the address and service-area settings. No pressure either way, and the steps above work whether or not we ever work together.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://support.google.com/business/answer/3038177" rel="noopener" target="_blank">Google Business Profile Help: Guidelines for representing your business on Google</a></li>
</ul>
`,
  },
  {
    slug: "what-should-a-cleaning-company-website-have",
    title: "What Should a Cleaning Company's Website Have?",
    description:
      "What a house or office cleaning website needs to win bookings: clear pricing, a quote form, trust signals, service areas and a Google profile that matches.",
    date: "2026-11-26",
    excerpt:
      "People let you into their home, so trust decides who gets hired. Here's what a cleaning company website needs, from pricing to service areas.",
    body: `
<p>A cleaning company's website needs to do one job: make a stranger comfortable enough to let you into their home or office. That means clear services and pricing (or what affects the price), a quick quote or booking form, visible proof you're trustworthy, and the neighbourhoods you cover in plain words. Here's the checklist I use when I build sites for cleaning businesses.</p>

<h2>1. Say what you clean, and for whom</h2>
<p>Homeowners and office managers search differently, so give each its own section or page. Typical services to list separately:</p>
<ul>
<li>Regular house cleaning (weekly, bi-weekly, monthly)</li>
<li>One-time and deep cleans</li>
<li>Move-in and move-out cleans</li>
<li>Vacation rental turnovers</li>
<li>Office and commercial cleaning</li>
</ul>
<p>People type things like "move out cleaning near me", not "cleaning services". One page per main service gives Google a clear match. I go through the wider page list in <a href="/blog/what-pages-does-a-small-business-website-need/">What Pages Does a Small Business Website Need?</a></p>

<h2>2. Be upfront about price</h2>
<p>Nobody wants to phone just to learn whether you're in their budget. You don't have to publish every number. A starting price ("Regular cleans from $X for a one-bedroom") or a short list of what affects the cost (home size, number of bathrooms, pets, how long since the last clean) is enough to filter out the wrong enquiries and attract the right ones.</p>

<h2>3. Make quoting and booking quick</h2>
<p>A short form (name, phone, address or postal code, type of clean, preferred timing) beats an email address every time. If you'd like customers to pick a time themselves, look at <a href="/online-booking-website/">online booking</a>, and see <a href="/blog/how-do-i-add-online-booking-to-my-small-business-website/">how to add online booking to your website</a> for how it works. Put a tap-to-call number at the top of every page, too.</p>

<h2>4. Show you're trustworthy</h2>
<p>This matters more for cleaners than almost any other trade. Put these where people see them, but only claim what's true for your business:</p>
<ul>
<li>Whether you're insured and, if you are, a line saying so</li>
<li>Whether your staff are background-checked</li>
<li>Your satisfaction guarantee or re-clean policy</li>
<li>What products you use, especially if you offer eco-friendly or fragrance-free options</li>
<li>A real photo of you or your team, with first names</li>
<li>Real customer reviews, with permission</li>
</ul>
<p>Never invent testimonials. If you don't have many reviews yet, <a href="/blog/how-do-i-get-more-google-reviews-for-my-small-business/">here's how to ask for them</a>.</p>

<h2>5. Spell out your service area</h2>
<p>List the towns and neighbourhoods you cover, in sentences on the page rather than hidden in a footer. Then match it on Google. If you clean at customers' homes and don't welcome visitors at your own address, Google's guidance is to remove your address from your Business Profile and enter a service area instead. A few details from Google's help page:</p>
<ul>
<li>You set service areas by city, postal code or other area, not by a radius.</li>
<li>You can have up to 20 service areas.</li>
<li>The overall area shouldn't stretch more than about two hours' drive from your business.</li>
</ul>
<p>If your Business Profile isn't set up yet, start with <a href="/blog/how-do-i-verify-my-google-business-profile/">how to verify it</a>, then work through the <a href="/blog/local-seo-checklist-small-business-bc/">local SEO checklist for BC</a>. Keep your business name, phone and service area the same everywhere they appear.</p>

<h2>6. Before-and-after photos, taken properly</h2>
<p>Good photos of your own work do more than any stock image. Take them in decent light, from the same angle before and after, and ask the customer before you post anything showing their home. Compress them so the page stays quick on a phone; <a href="/blog/why-is-my-website-slow-on-phones/">here's why speed matters</a>. If you'd rather not shoot them yourself, photography is one of the add-ons I offer.</p>

<h2>7. Answer the questions people always ask</h2>
<p>A short FAQ saves you phone calls and builds confidence. Common ones for cleaners:</p>
<ul>
<li>Do I need to be home?</li>
<li>Do you bring your own supplies and equipment?</li>
<li>How do I pay, and when?</li>
<li>What if I'm not happy with the clean?</li>
<li>What's your cancellation or rescheduling policy?</li>
</ul>

<h2>8. Keep follow-up organized</h2>
<p>Cleaning leads go cold quickly. If three people ask for a quote on Monday, the first to reply usually gets the job. A simple <a href="/website-with-crm/">built-in CRM</a> that logs every enquiry and reminds you to follow up helps; <a href="/blog/how-do-i-follow-up-with-website-enquiries-small-business/">this guide to following up</a> has a plain routine you can start today. If you email customers promotions, make sure you have permission first (see <a href="/blog/can-i-email-customers-without-permission-canada-casl/">CASL basics</a>).</p>

<h2>How FreeSite Company can help</h2>
<p>I'm Jeremy, a web designer in Squamish, and I build custom, hand-coded websites for Canadian small businesses for free. If you keep it, it's $9/month for the first three months and $13/month after that (or $89/year), month-to-month, cancel any time, and you own the code. Booking, a CRM and a domain and email at your own address are available as add-ons; you can see the <a href="/free-website-for-cleaning-services/">cleaning company page</a> or the <a href="/add-ons/">add-ons</a> if you're curious. No pressure either way.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://support.google.com/business/answer/9157481">Google Business Profile Help: Manage your service area</a></li>
</ul>
`,
  },
  {
    slug: "what-should-a-tour-operator-website-have",
    title: "What Should a Tour Operator's Website Have? A Checklist",
    description:
      "What a tour, guiding or rental company website needs to turn visitors into bookings: booking links, trip pages, photos, maps and seasonal updates.",
    date: "2026-11-25",
    excerpt:
      "Visitors book whoever makes it easiest. Here's what a tour, guiding or rental website needs, from a Book now button to meeting-point details.",
    body: `
<p>A tour operator's website needs one thing above everything else: a clear way to book, one tap away on every page, backed by a page for each trip with photos, price, duration and what's included. Visitors usually plan on their phones, often from another town or country, and they book whoever makes the decision easiest. Here's the checklist I use when I build sites for tour, guiding and rental businesses.</p>

<h2>1. A Book now button on every page</h2>
<p>Whether you use FareHarbor, Rezdy, Checkfront or booking built into your own site, the button should sit in the header and be easy to hit with a thumb. Don't make people hunt through menus. If you'd rather run booking on your own site, see <a href="/blog/how-do-i-add-online-booking-to-my-small-business-website/">how to add online booking to your website</a> and the <a href="/online-booking-website/">online booking</a> option.</p>

<h2>2. One page per trip or rental</h2>
<p>Each tour or rental deserves its own page, not a paragraph on a general page. Include:</p>
<ul>
<li>A short description of what the experience is actually like</li>
<li>Duration, start times and season</li>
<li>Price, and what's included and not included</li>
<li>Age, fitness or skill requirements, and what to bring</li>
<li>Group size and private-trip options</li>
<li>Your cancellation and weather policy, in plain language</li>
</ul>
<p>A page like this also gives you something specific to show up for in search. Someone typing "kayak rental near me" or "things to do in Squamish" is far more likely to land on a page about that exact thing than on a generic home page.</p>

<h2>3. Real photos, and a bit of video</h2>
<p>Tourism is a visual sale. Use your own photos of real guests (with permission) and your real gear, guides and locations. Keep file sizes small so pages load quickly on weak mobile signal, which matters at a trailhead or on a ferry. Our guide to <a href="/blog/why-is-my-website-slow-on-phones/">why websites are slow on phones</a> covers the usual culprits. I also do photography and video if you'd like a hand.</p>

<h2>4. Getting there: meeting point, parking and map</h2>
<p>A surprising share of day-of phone calls are "where do we meet?" and "where do I park?" Answer them on the site and in your booking confirmation:</p>
<ul>
<li>The exact meeting spot, with a map link</li>
<li>Parking details and any fees</li>
<li>What to do if guests are running late</li>
<li>A phone number that works on the day</li>
</ul>

<h2>5. Trust details</h2>
<p>Guests are putting their time, and sometimes their safety, in your hands. Show the things that are true for you: your guides' experience, certifications, insurance, your safety briefing and the years you've operated. Only include what you can back up. Don't pad it.</p>
<p>If you guide or charge for activities on provincial Crown land in BC, you generally need authorization from the province. The government's <a href="https://www2.gov.bc.ca/gov/content/industry/natural-resource-use/natural-resource-permits/permit-connect-bc/permit-connect-bc-adventure-tourism">Permit Connect BC page for adventure tourism</a> is the place to check what applies to you. I'm a web designer, not a lawyer, so I won't advise on that part.</p>

<h2>6. A Google Business Profile that matches your site</h2>
<p>Many visitors will find you through Google Maps first. Make sure your profile has the same name, phone number, hours and season details as your site, and add your booking page as a booking or appointment link. Google's community guidance notes that the options you see depend on your business category, so check what's available for yours. Our <a href="/blog/local-seo-checklist-small-business-bc/">local SEO checklist</a> walks through the basics, and <a href="/blog/how-do-i-set-holiday-hours-on-google-business-profile/">setting special hours</a> helps in the shoulder seasons.</p>

<h2>7. Easy seasonal changes</h2>
<p>Most tour and rental businesses change with the seasons: new trips, new prices, shorter hours, a winter closure. Your site should let you swap those without a big project. Update trip pages, pause bookings when you're closed, and put a short notice on the home page when something changes.</p>

<h2>8. Language and accessibility for visitors</h2>
<p>Write in plain English with short sentences. Many guests will be reading it as a second language. Use clear button labels, readable text sizes and good contrast. It helps everyone, and it's covered in more detail in <a href="/blog/does-my-small-business-website-need-to-be-accessible-canada/">accessibility for BC business websites</a>.</p>

<h2>9. A simple way to ask a question</h2>
<p>Not everyone is ready to book. A short contact form, a phone number you can tap and an honest FAQ (weather, what to wear, cancellations, kids) catch the people sitting on the fence. Reply quickly. In tourism, the first business to answer often gets the booking.</p>

<h2>How FreeSite Company can help</h2>
<p>I'm Jeremy, a web designer in Squamish, and tour and rental sites are some of the ones I build most, including for a water taxi, a canoe rental and an outdoor guide here. I build Canadian small businesses a custom, hand-coded website for free. It's $9/month (then $13/month after three months, or $89/year), month-to-month, cancel any time, only if you keep it, and you own the code. Have a look at the <a href="/free-website-for-tour-operators/">free website for tour operators</a> page, or the <a href="/plans">plans</a> if you're curious.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www2.gov.bc.ca/gov/content/industry/natural-resource-use/natural-resource-permits/permit-connect-bc/permit-connect-bc-adventure-tourism">Government of BC: Permit Connect BC, adventure tourism</a></li>
<li><a href="https://support.google.com/business/community-guide/346935230/how-to-add-remove-edit-booking-links-or-ordering-links-on-google-business-profile-2025-guide?hl=en">Google Business Profile Community: Add, remove or edit booking links</a></li>
</ul>
`,
  },
  {
    slug: "how-do-i-set-holiday-hours-on-google-business-profile",
    title: "How Do I Set Holiday Hours on Google Business Profile?",
    description:
      "How to set holiday and special hours on your Google Business Profile so customers don't show up to a locked door, plus what to put on your website too.",
    date: "2026-11-24",
    excerpt:
      "Holiday hours take five minutes to set on Google and save you from annoyed customers. Here are the steps, the limits and what to update on your website.",
    body: `
<p>You set holiday hours in your Google Business Profile under Edit profile, then Hours, then the pencil next to "Special hours". Pick the date, mark it closed or enter that day's hours, and save. It takes about five minutes, and it stops customers turning up to a locked door on December 25. With the holidays close, now's the time to do it.</p>

<h2>Step by step</h2>
<ul>
<li>Sign in to Google with the account that manages your profile (search your business name while signed in, or go to business.google.com)</li>
<li>Choose <strong>Edit profile</strong>, then <strong>Hours</strong></li>
<li>Next to <strong>Special hours</strong>, click the pencil icon</li>
<li>Pick the date. Google often suggests upcoming holidays for you</li>
<li>Tick <strong>Closed</strong>, or enter the hours you'll be open that day</li>
<li>Save, then search for your business to check that the change shows</li>
</ul>
<p>Google may review changes before they go live, so don't leave this until the morning of the holiday. If you haven't verified your profile yet, start with <a href="/blog/how-do-i-verify-my-google-business-profile/">how to verify your Google Business Profile</a>.</p>

<h2>Rules worth knowing</h2>
<ul>
<li><strong>Your main hours need to say "Open with main hours".</strong> Otherwise special hours won't display.</li>
<li><strong>Special hours are for short changes.</strong> Google describes them for temporary adjustments or closures of up to 6 days in a row.</li>
<li><strong>One set of special hours can't be longer than 24 hours.</strong> If you're open past midnight, split it into two entries.</li>
<li><strong>They only apply to the dates you enter.</strong> Your regular hours return afterwards, but check back next year, because holiday dates change and you'll want to confirm them again.</li>
<li><strong>Different hours for a service?</strong> Google has a separate "More hours" option for things like delivery, takeout or appointments only.</li>
</ul>

<h2>Which dates to add</h2>
<p>Add every day your hours differ from normal, not only statutory holidays. For many Canadian businesses that's:</p>
<ul>
<li>Christmas Eve, Christmas Day and Boxing Day</li>
<li>New Year's Eve and New Year's Day</li>
<li>Family Day and Good Friday</li>
<li>Any long weekend you close early or open late</li>
<li>Private events, staff days, or a winter break</li>
</ul>
<p>Which days apply to you depends on your business. Check the <a href="https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/statutory-holidays">BC Employment Standards page on statutory holidays</a> if you have staff and aren't sure what's required.</p>

<h2>Longer closures</h2>
<p>If you're shutting for a week or more, special hours aren't the right tool. Google offers a temporarily closed setting for longer breaks, and that's what I'd use for a month-long winter closure. Remember to switch it back when you reopen.</p>

<h2>Don't forget your website and other listings</h2>
<p>Google is only one place people check. Update the rest of these on the same day:</p>
<ul>
<li>A short notice on your home page and contact page: "Closed December 24 to 26. Back December 27."</li>
<li>Your phone voicemail and email auto-reply</li>
<li>Facebook and Instagram pages</li>
<li>Any online booking page, so people can't book on days you're closed</li>
</ul>
<p>Mismatched hours are one of the most common reasons for unhappy reviews, and consistent details also help your <a href="/blog/local-seo-checklist-small-business-bc/">local SEO</a>. If you do get a grumpy one-star about a closed door, a calm public reply goes a long way, and <a href="/blog/how-do-i-get-more-google-reviews-for-my-small-business/">getting more happy reviews</a> balances it out.</p>

<h2>Make it a yearly habit</h2>
<p>Put a reminder in your calendar for early November: "Update holiday hours." Add the dates, post the website notice, and take it down in January. Once it's a routine, it's a ten-minute job.</p>

<h2>How FreeSite Company can help</h2>
<p>I'm Jeremy, a web designer in Squamish. I build Canadian small businesses a custom, hand-coded website for free, and I can update your hours or add a holiday notice when you ask. It's $9/month (then $13/month after three months, or $89/year), month-to-month, cancel any time, only if you keep it, and you own the code. I can also set up your Google Business Profile as an add-on. Have a look at the <a href="/plans">plans</a> if you're curious.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://support.google.com/business/answer/6303076">Google Business Profile Help: How to set special hours</a></li>
<li><a href="https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/statutory-holidays">Government of BC: Statutory holidays</a></li>
</ul>
`,
  },
  {
    slug: "what-should-a-landscaper-website-have",
    title: "What Should a Landscaper's Website Have? A Checklist",
    description:
      "What a landscaping or lawn care website needs to win jobs: a project gallery, seasonal service pages, a quote form with yard details, service areas and speed.",
    date: "2026-11-23",
    excerpt:
      "Landscaping is won with pictures and clear quotes. Here's the checklist I use when I build a website for a landscaper, gardener or lawn care business.",
    body: `
<p>A good landscaper's website shows finished projects up front, lists every service you offer by season, makes it easy to ask for a quote, and spells out the towns you serve. People hire a landscaper based on what they can see, so photos do most of the selling. Here's the checklist I work from when I build a site for a landscaping or lawn care business.</p>

<h2>1. A project gallery that leads the home page</h2>
<p>Nobody can judge your work from a description. Put your best finished jobs near the top of the home page, then give a fuller gallery its own page. Before-and-after pairs of the same yard from the same angle are the most convincing thing a landscaper can show.</p>
<ul>
<li>Use your own photos, not stock images</li>
<li>Add a short caption: the town, the work done, roughly how long it took</li>
<li>Compress the images so the page still loads quickly on a phone</li>
<li>Ask the homeowner before posting photos that show their property</li>
</ul>

<h2>2. A separate page for each service</h2>
<p>Customers don't search for "landscaping". They search for "spring yard cleanup", "retaining wall", "weekly lawn mowing" or "snow removal". Give each main service its own page that says what's included, how it works and what affects the price. That gives Google a clear page to show for each search. My <a href="/blog/what-pages-does-a-small-business-website-need/">guide to the pages a small business site needs</a> goes through the wider list.</p>

<h2>3. Seasonal services, kept current</h2>
<p>Landscaping changes with the calendar. In fall people want leaf cleanup and winterizing; in winter, snow removal; in spring, cleanups and planting. Your site should match what you're selling right now. Feature the current season's services on the home page and update them as the year turns, so a visitor in November isn't reading about a May special.</p>

<h2>4. A quote form that asks the right questions</h2>
<p>A bare "contact us" box leaves you chasing details. A short form that asks for the following lets you quote faster and weed out jobs outside your area:</p>
<ul>
<li>Name, phone number and email</li>
<li>Address or postal code</li>
<li>Which services they want</li>
<li>Rough size of the yard</li>
<li>A way to attach a photo or two</li>
</ul>
<p>Then make sure the enquiry reaches you straight away, and reply the same day. My post on <a href="/blog/how-do-i-follow-up-with-website-enquiries-small-business/">following up website enquiries and quotes</a> covers the routine.</p>

<h2>5. Maintenance plans people can sign up for</h2>
<p>One-off jobs are great, but recurring work like weekly mowing or seasonal visits is what keeps a landscaping business steady. Explain your maintenance options plainly: what's included, how often you visit and how to get started. A visitor who can see the plan and tap a button to ask about it is far more likely to follow through than one who has to guess.</p>

<h2>6. Your service area, written out</h2>
<p>List every town and neighbourhood you cover in real sentences on your site. If you work in Squamish, Whistler and Pemberton, say so. Do the same on your Google Business Profile so you show up when someone nearby searches "landscaper near me". My <a href="/blog/local-seo-checklist-small-business-bc/">local SEO checklist for BC</a> covers the profile side.</p>

<h2>7. Proof you're the real thing</h2>
<p>Show that you're insured, mention any relevant qualifications or certifications you hold, and include any workmanship guarantee. Add a few genuine reviews and link to your Google profile so people can read the rest. Never invent or buy reviews; ask satisfied customers for one right after the job. If you want a hand with that, see <a href="/blog/how-do-i-get-more-google-reviews-for-my-small-business/">how to get more Google reviews</a>.</p>

<h2>8. A phone-friendly, fast site</h2>
<p>Most people look up a landscaper on their phone, often standing in the yard they're annoyed about. Make sure your phone number is a tap-to-call link at the top of every page, text is easy to read and photos don't make the page crawl. Heavy page builders and giant uncompressed images are the usual culprits; a lean, hand-coded site avoids them.</p>

<h2>What you can skip</h2>
<ul>
<li>A blog you won't keep up with</li>
<li>Autoplay videos, sliders and pop-ups</li>
<li>Long company-history pages; a short paragraph and a photo of you and your crew is plenty</li>
</ul>

<h2>How FreeSite Company can help</h2>
<p>I'm Jeremy, a web designer in Squamish. I build landscapers a custom, hand-coded website for free, with a project gallery, seasonal service pages and a quote form that collects the details you need. You see it finished before paying anything, and it's $9/month (then $13/month after three months, or $89/year), month-to-month, cancel any time, only if you keep it. You own the code. There's more on what I do for <a href="/free-website-for-landscapers/">landscapers and lawn care businesses</a> if you'd like a look.</p>
`,
  },
  {
    slug: "how-do-i-follow-up-with-website-enquiries-small-business",
    title: "How Do I Follow Up With Website Enquiries and Quotes?",
    description:
      "A plain guide to following up website enquiries: reply fast, track every lead in one place, send a polite nudge on quotes, and stay on the right side of CASL.",
    date: "2026-11-22",
    excerpt:
      "Most lost leads aren't lost to a competitor, they're lost to a slow or forgotten reply. Here's a simple follow-up routine a small business can actually keep up with.",
    body: `
<p>The best way to follow up on a website enquiry is to reply the same day with a real answer, write down what happens next, and send one polite nudge if a quote goes quiet. You don't need fancy software to do it, but you do need one place where every lead lives so none of them slip through. Here's the routine I'd set up for any small business.</p>

<h2>1. Get every enquiry into one place</h2>
<p>Leads arrive from everywhere: the contact form, a Facebook message, a missed call, a text, a chat on your site. If they're spread over five inboxes, some will be forgotten. Pick one list, even a spreadsheet, and put every enquiry on it with a name, contact details, what they asked for and the date.</p>
<p>When you outgrow a spreadsheet, a simple CRM does the same job with less effort. I can connect your site so form submissions and chats land in one pipeline automatically. See <a href="/website-with-crm/">websites with a built-in CRM</a> for how that works.</p>

<h2>2. Reply fast, and say something useful</h2>
<p>I won't quote a statistic here, but you already know how it feels from the other side: when you ask three businesses for a price, the one that answers first and clearly usually wins your attention. Aim to reply the same business day, even if it's only to say "got it, I'll send a quote by Thursday."</p>
<p>A good first reply does three things:</p>
<ul>
<li>Thanks them by name and repeats what they asked for, so they know you read it</li>
<li>Answers the easy questions (availability, service area, rough timing)</li>
<li>Says exactly what happens next and when</li>
</ul>
<p>If your form asks the right questions up front (job type, location, preferred date), your first reply gets much easier to write. Trades and service businesses especially benefit; my <a href="/blog/what-should-a-plumber-website-have/">plumber website checklist</a> shows the kind of quote form I mean.</p>

<h2>3. Use stages so you know who needs a nudge</h2>
<p>Keep it to a handful of stages:</p>
<ul>
<li><strong>New:</strong> they've just contacted you</li>
<li><strong>Contacted:</strong> you've replied or spoken</li>
<li><strong>Quoted:</strong> a price or proposal is out</li>
<li><strong>Won or lost:</strong> the job is booked, or it isn't happening</li>
</ul>
<p>Every Monday, scan the list for anything sitting in "Quoted" for more than a few days. Those are your follow-ups. Putting a due date on each ("call back Tuesday") beats trusting your memory.</p>

<h2>4. A follow-up that doesn't feel pushy</h2>
<p>Most people who go quiet aren't saying no. They're busy, comparing options or waiting on a partner. A short, friendly check-in works well:</p>
<ul>
<li>Day 2 or 3 after the quote: "Just checking the quote reached you and answering any questions."</li>
<li>About a week later: one more nudge, ideally with something new (an available date, a quick answer to a question they raised).</li>
<li>After that: leave the door open, mark it lost, and move on.</li>
</ul>
<p>Two or three touches is plenty. Past that it starts to feel like pressure, and it rarely helps your reputation in a small community.</p>

<h2>5. Know the CASL basics for email follow-ups</h2>
<p>In Canada, follow-up emails and texts can count as commercial messages under CASL. Replying directly to what someone asked you is one thing; sending a promotional email months later is another. Under the Act, a person's inquiry about your products or services within the previous six months can give you implied consent to send relevant messages. That's a time-limited window, and the burden of proving consent is on the sender. So keep a note of when and how they contacted you, and include your identity and a working unsubscribe in commercial messages.</p>
<p>I'm not a lawyer, and this isn't legal advice. For the details, see my longer guide on <a href="/blog/can-i-email-customers-without-permission-canada-casl/">emailing customers under CASL</a> and the official sources below.</p>

<h2>6. Make the first step easy to take</h2>
<p>Follow-up is much easier when customers can move themselves forward. If your service suits it, <a href="/online-booking-website/">online booking</a> lets people pick a time instead of waiting for you to reply, and it drops the appointment straight into your calendar. For quotes, a clear "what happens next" line on your site cuts down on back-and-forth.</p>

<h2>A simple checklist</h2>
<ul>
<li>One list or CRM for every lead, from every channel</li>
<li>Same-day first reply that says what happens next</li>
<li>Stages from New to Won/Lost</li>
<li>A weekly check for quotes that have gone quiet</li>
<li>Two or three friendly nudges, then let it go</li>
<li>A note of when each person contacted you, for CASL</li>
</ul>

<h2>How FreeSite Company can help</h2>
<p>I'm Jeremy, a web designer in Squamish, BC. I build Canadian small businesses a custom, hand-coded website for free. You pay $9/month for the first three months, then $13/month, or $89/year, only if you keep it. It's month-to-month, cancel any time, and you own the code. A built-in CRM and online booking are available as add-ons if you want leads organized for you; the options are on the <a href="/add-ons/">add-ons page</a>. No pressure, just ask if you'd like to talk it through.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://laws-lois.justice.gc.ca/eng/acts/E-1.6/page-2.html">Government of Canada: Canada's Anti-Spam Legislation (S.C. 2010, c. 23), section 10(10)</a></li>
<li><a href="https://crtc.gc.ca/eng/com500/guide.htm">CRTC: Guidance on implied consent under CASL</a></li>
<li><a href="https://crtc.gc.ca/eng/com500/faq500.htm">CRTC: Frequently asked questions about CASL</a></li>
</ul>
`,
  },
  {
    slug: "what-should-an-auto-repair-shop-website-have",
    title: "What Should an Auto Repair Shop Website Have?",
    description:
      "What a mechanic or detailing shop website needs: services and makes, booking, honest pricing, trust signals, hours and a Google Business Profile that matches.",
    date: "2026-11-21",
    excerpt:
      "A good auto shop website answers three questions before the phone rings: do you work on my car, roughly what will it cost, and can I trust you. Here's my checklist.",
    body: `
<p>An auto repair shop website needs to answer three things quickly: do you work on my vehicle, roughly what will it cost, and how do I book. Add your hours, a tap-to-call number and proof that real customers trust you, and you've covered most of what a driver with a warning light wants to know. Here's the checklist I use when I build for a mechanic or detailer.</p>

<h2>1. Services and makes, each in plain words</h2>
<p>List what you actually do: oil changes, brakes, tires, diagnostics, alignments, detailing. If you specialize in certain makes, such as Subarus, diesel trucks or European cars, say so on the page. People search for exactly that ("brake repair Squamish", "diesel mechanic near me"), and a page that names the job and the town is far easier for Google to match than a vague "we fix cars" line. One short section per service works better than one giant list.</p>

<h2>2. A clear way to book</h2>
<p>Put one obvious "Book a service" button near the top, plus a tap-to-call number for the urgent stuff. A simple request form (name, phone, vehicle, what's wrong) saves a lot of phone tag. If you'd like customers to pick a time slot themselves, <a href="/online-booking-website/">online booking</a> is available as an add-on.</p>

<h2>3. Honest starting prices</h2>
<p>You can't price every repair without seeing the vehicle, but you can list starting prices for common jobs like an oil change, a tire swap or a basic detail, and explain how you quote the rest. Something like "we'll call with an estimate before any work starts" sets expectations and cuts down on the "how much for...?" calls. Keep the prices current; an old price on your site is worse than none.</p>

<h2>4. Trust signals</h2>
<p>Drivers are handing over something expensive and often don't know what's wrong with it, so trust matters more here than in most trades. Show what's real:</p>
<ul>
<li>Technician certifications or training, if you have them</li>
<li>Your warranty on parts and labour, in writing</li>
<li>Your own Google reviews, linked or quoted with permission</li>
<li>Photos of your actual shop, bays and team</li>
</ul>
<p>If reviews are thin, my guide on <a href="/blog/how-do-i-get-more-google-reviews-for-my-small-business/">getting more Google reviews</a> is a good place to start.</p>

<h2>5. Hours, address and a map</h2>
<p>Show your hours, address, parking and drop-off instructions where people see them without scrolling. Say what happens after hours: is there a key drop box, and how do people get their keys back? Those practical details are what customers phone to ask, so answering them on the site saves your front counter time.</p>

<h2>6. Make your Google Business Profile match</h2>
<p>Most people find a shop through Google Search and Maps, so your profile and website should tell the same story. According to Google's help pages, you can add one link for your services list and up to 10 links for booking an appointment, and you can mark one as "business preferred". Google also lets you set special hours for holidays or other temporary periods, which is handy around statutory holidays and shop closures. If you haven't claimed your profile yet, start with <a href="/blog/how-do-i-verify-my-google-business-profile/">how to verify your Google Business Profile</a>, then run through the <a href="/blog/local-seo-checklist-small-business-bc/">local SEO checklist</a>.</p>

<h2>7. Detailing packages laid out like a menu</h2>
<p>If you detail vehicles, show packages the way a restaurant shows a menu: name, what's included, starting price and roughly how long it takes. Before-and-after photos of your own work do more than any adjective. Use bright, natural-light photos and compress them so the page stays quick on a phone; see <a href="/blog/why-is-my-website-slow-on-phones/">why websites are slow on phones</a> if yours drags.</p>

<h2>8. A domain and email that look established</h2>
<p>A web address like yourshop.ca on your invoices, work orders and van lettering is easy to remember, and email at that address looks better than a free webmail account when you're quoting a fleet customer. You can see what's available with the <a href="/domains">domain search</a>, and I covered the choice in <a href="/blog/should-i-get-a-dot-ca-or-dot-com-domain-for-my-canadian-business/">.ca or .com?</a></p>

<h2>What you can skip</h2>
<ul>
<li>Stock photos of generic mechanics</li>
<li>Long paragraphs about the company history</li>
<li>Pop-ups that cover your phone number</li>
<li>A "Contact us" page that is only a form with no phone or address</li>
</ul>

<h2>How FreeSite Company can help</h2>
<p>I'm Jeremy, a web designer in Squamish. I build mechanics, tire shops and detailers a custom, hand-coded website for free. You see it finished before paying anything, and it's $9/month (then $13/month after three months, or $89/year), month-to-month, cancel any time, only if you keep it. You own the code. You can see what I put together for <a href="/free-website-for-auto-repair/">auto repair and detailing shops</a>, and add-ons like booking or a built-in CRM are there if you want them later.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://support.google.com/business/answer/6218037" rel="noopener" target="_blank">Google Business Profile Help: Add or edit local business links</a></li>
<li><a href="https://support.google.com/business/answer/3039617" rel="noopener" target="_blank">Google Business Profile Help: Edit your business information, including special hours</a></li>
</ul>
`,
  },
  {
    slug: "what-should-a-restaurant-website-have",
    title: "What Should a Restaurant Website Have? A Practical Checklist",
    description:
      "What a restaurant or cafe website needs: a real text menu, hours, tap-to-call, ordering and reservation links, Google Business Profile links and fast loading.",
    date: "2026-11-20",
    excerpt:
      "A restaurant website has to answer four questions fast: what's on the menu, are you open, where are you, and how do I order or book. Here's my checklist.",
    body: `
<p>A good restaurant website answers four questions in seconds: what's on the menu, are you open right now, where are you, and how do I order or reserve. If a hungry person on a phone can find all four without pinching and zooming, the site is doing its job. Here's the checklist I use when I build a site for a restaurant, cafe or food truck.</p>

<h2>1. Your menu as real text on the page</h2>
<p>The menu is the most-visited page on most restaurant sites, so make it easy. Put it on the page as ordinary text with prices, not as a photo or a PDF someone has to download and zoom into. Text loads quickly, reads well on a small screen, can be updated in a minute, and gives search engines your dish names to match. Mark vegetarian, vegan, gluten-free and common allergens clearly, and keep the menu current. An out-of-date menu is worse than none.</p>

<h2>2. Hours, address and phone at the top</h2>
<p>Put your hours, address and a tap-to-call number where people see them without scrolling, and repeat them in the footer of every page. Include holiday hours and any seasonal changes. This is also where most "are you open?" searches end, so make sure the hours on your site match your Google profile exactly.</p>

<h2>3. A clear way to order or reserve</h2>
<p>Decide what you want people to do and give it one obvious button: "Order pickup", "Reserve a table" or "Call us". Whichever tools you use, link to them from a single prominent spot rather than scattering five different links around. If you'd like reservations or table bookings to run through your own site, <a href="/online-booking-website/">online booking</a> is available as an add-on. If you sell merchandise, gift cards or packaged food, an <a href="/ecommerce-website-canada/">online store</a> is an upgrade too.</p>

<h2>4. Photos of your own food and room</h2>
<p>Skip stock photos. Show your actual dishes, your dining room, your patio and your team. Good natural light and a clean plate make a big difference, and a handful of strong photos beats a gallery of forty mediocre ones. Compress them so they don't slow the page down. If you'd rather have a professional do it, photography and video are available as add-ons.</p>

<h2>5. Connect the site to your Google Business Profile</h2>
<p>For a restaurant, most discovery happens on Google Search and Maps, not on your own website. So the two should work together. According to Google's help pages, a Business Profile has a field for a menu link, and you can add links for booking and food ordering (up to 10 links per type) from the Business Information section or in Maps. Point the menu link at the menu page on your own site so people see your current prices and dishes. You must be verified first; my guide on <a href="/blog/how-do-i-verify-my-google-business-profile/">verifying your Google Business Profile</a> walks through it, and the <a href="/blog/local-seo-checklist-small-business-bc/">local SEO checklist</a> covers the rest.</p>
<p>One thing to know: Google says third-party ordering and reservation providers can add their own links to your profile automatically. It's worth checking now and then which links are showing, and making sure they send people where you want.</p>

<h2>6. Speed on a phone</h2>
<p>People often look up a restaurant while standing on a sidewalk with one bar of signal. Big uncompressed photos, auto-playing video and heavy page builders make a site crawl. A lean, hand-coded site with sized images loads fast almost anywhere. If yours feels slow, read <a href="/blog/why-is-my-website-slow-on-phones/">Why Is My Website Slow on Phones?</a></p>

<h2>7. A short "about" and the practical details</h2>
<p>Two or three sentences about who you are and what you cook is plenty. Then the practical details people ask over and over:</p>
<ul>
<li>Parking and transit nearby</li>
<li>Wheelchair access and washrooms</li>
<li>Dog-friendly patio or not</li>
<li>Large group, private event or catering enquiries</li>
<li>Whether you take walk-ins or only reservations</li>
</ul>
<p>Each of these is one less phone call for your staff during a rush.</p>

<h2>8. Your own domain and email</h2>
<p>A name like yourrestaurant.ca on your menu cards, signage and receipts looks established and is easy to remember. Email at that address (for example, events@yourrestaurant.ca) looks better than a free webmail account when someone wants to book a group. You can check what's available with the <a href="/domains">domain search</a>.</p>

<h2>What you can skip</h2>
<ul>
<li>Autoplay music or video.</li>
<li>A menu that only exists as a scanned image.</li>
<li>A long history of the building. Keep it short.</li>
<li>Pop-ups that cover the hours and menu.</li>
</ul>

<h2>How FreeSite Company can help</h2>
<p>I'm Jeremy, a web designer in Squamish. I build restaurants, cafes and food businesses a custom, hand-coded website for free. You see it finished before paying anything, and it's $9/month (then $13/month after three months, or $89/year), month-to-month, cancel any time, only if you keep it. You own the code. If you're curious, take a look at what I build for <a href="/free-website-for-restaurants/">restaurants</a>.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://support.google.com/business/answer/6218037" rel="noopener" target="_blank">Google Business Profile Help: Add or edit local business links</a></li>
<li><a href="https://support.google.com/business/answer/9455840" rel="noopener" target="_blank">Google Business Profile Help: Add or edit your menu</a></li>
</ul>
`,
  },
  {
    slug: "does-my-small-business-website-need-to-be-accessible-canada",
    title: "Does My Business Website Need to Be Accessible in BC?",
    description:
      "Is website accessibility required for a small business in BC? What the Accessible BC Act covers today, what WCAG is, and simple fixes that help every visitor.",
    date: "2026-11-19",
    excerpt:
      "BC's accessibility law mainly targets the public sector for now, but an accessible site helps every customer. Here's where things stand and what to fix first.",
    body: `
<p>For most small private businesses in BC, there's no accessibility standard for websites that you're legally required to meet today, but the rules are developing and an accessible site is good business regardless. I'm not a lawyer, so treat this as a plain-language overview and check the official sources below for your situation.</p>

<h2>What BC's law covers right now</h2>
<p>The <em>Accessible British Columbia Act</em> passed in 2021. Its first duties (an accessibility committee, an accessibility plan and a way to collect feedback) apply to the provincial government and to organizations the regulations name, which so far are mainly public-sector bodies such as school districts, health authorities and municipalities.</p>
<p>The Act also sets up accessibility standards. The first two, Employment Accessibility and Accessible Service Delivery, were proposed to the Minister at the end of 2025 and, as far as I can tell from the Province's own pages, are still in draft form. Government decides which organizations each standard will apply to, so I can't tell you today whether or when a small business would be covered. Check the Province's accessibility standards page before relying on anything I've said here.</p>
<p>Separately, the federal <em>Accessible Canada Act</em> applies to federally regulated sectors such as banking, broadcasting and interprovincial transportation, which doesn't describe most local shops and trades.</p>

<h2>What WCAG is</h2>
<p>When people talk about accessible websites, they usually mean the Web Content Accessibility Guidelines (WCAG), an international standard published by the W3C. WCAG 2.2 is the latest version. Each requirement sits at level A, AA or AAA, and AA is the level most organizations aim for. It's organized around four ideas: content should be perceivable, operable, understandable and robust.</p>
<p>You don't need to read the whole thing. A handful of habits cover a lot of ground.</p>

<h2>Why bother if it isn't required?</h2>
<ul>
<li><strong>More people can use your site.</strong> That includes people with low vision, people who navigate by keyboard or screen reader, and anyone squinting at a phone in bright sun.</li>
<li><strong>The fixes help everyone.</strong> Readable text, clear buttons and labelled forms make a site easier for all customers.</li>
<li><strong>It lines up with good SEO and speed.</strong> Descriptive headings and image descriptions also help search engines understand your pages.</li>
</ul>

<h2>Seven practical fixes</h2>
<h3>1. Readable colour contrast</h3>
<p>Under WCAG AA, normal text needs a contrast ratio of at least 4.5:1 against its background. Large text (18pt or bigger, or 14pt or bigger if bold) needs at least 3:1. Light grey text on white is the most common failure. Free contrast checkers, such as WebAIM's, take two colours and tell you the ratio.</p>
<h3>2. Descriptions for images</h3>
<p>Every meaningful image needs a short text description (alt text) so a screen reader can describe it. A photo of your finished deck might be "Cedar deck with glass railing on a Squamish home". Purely decorative images can have empty alt text.</p>
<h3>3. Labelled forms</h3>
<p>Every field in your contact or booking form should have a visible label, not just placeholder text that vanishes when someone types. Make error messages say what went wrong.</p>
<h3>4. Headings in a sensible order</h3>
<p>Use one main heading, then section headings in order. Screen reader users often jump from heading to heading, so they work like a table of contents.</p>
<h3>5. Keyboard-friendly navigation</h3>
<p>Try using your site with only the Tab key. You should be able to reach every link, button and menu, and see where you are. If you get stuck in a menu, that's a problem worth fixing.</p>
<h3>6. Descriptive link text</h3>
<p>"Click here" tells a screen reader user nothing. "See our drain cleaning services" does.</p>
<h3>7. Text that resizes, and tap targets that fit fingers</h3>
<p>Your site shouldn't break when someone enlarges the text, and buttons should be big enough to tap on a phone. A lean, well-built mobile layout helps here, and so does speed; see <a href="/blog/why-is-my-website-slow-on-phones/">Why Is My Website Slow on Phones?</a></p>

<h2>A quick self-check</h2>
<ul>
<li>Open your site on your phone and zoom the text up.</li>
<li>Tab through the home page with your keyboard.</li>
<li>Run your main text and button colours through a contrast checker.</li>
<li>Check that each photo has a description and each form field has a label.</li>
</ul>
<p>Automated tools catch only some problems, so treat them as a starting point. If your business serves the public in a regulated or public-sector setting, ask your regulator or a lawyer what applies to you.</p>

<h2>How FreeSite Company can help</h2>
<p>I'm Jeremy, a web designer in Squamish. I build Canadian small businesses a custom, hand-coded website for free, and I build with these basics in mind: readable colours, labelled forms, proper headings and image descriptions. It's $9/month (then $13/month after three months, or $89/year), month-to-month, cancel any time, only if you keep it, and you own the code. If you're also sorting out what pages you need, see <a href="/blog/what-pages-does-a-small-business-website-need/">What Pages Does a Small Business Website Need?</a>, or have a look at <a href="/plans">the plans</a>.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www2.gov.bc.ca/gov/content/governments/about-the-bc-government/initiatives/accessibility/standards" rel="noopener" target="_blank">Province of BC: Accessibility standards</a></li>
<li><a href="https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/21019" rel="noopener" target="_blank">BC Laws: Accessible British Columbia Act</a></li>
<li><a href="https://www.w3.org/WAI/standards-guidelines/wcag/" rel="noopener" target="_blank">W3C: Web Content Accessibility Guidelines (WCAG) overview</a></li>
<li><a href="https://webaim.org/articles/contrast/" rel="noopener" target="_blank">WebAIM: Contrast and Color Accessibility</a></li>
</ul>
`,
  },
  {
    slug: "how-do-i-get-more-google-reviews-for-my-small-business",
    title: "How Do I Get More Google Reviews for My Business?",
    description:
      "How to get more Google reviews the honest way: use your Business Profile review link or QR code, ask at the right moment, reply to every review and avoid incentives.",
    date: "2026-11-18",
    excerpt:
      "The simplest way to get more Google reviews is to ask, every time, with a direct link. Here's how to do it within Google's rules, plus what to say and when.",
    body: `
<p>The most reliable way to get more Google reviews is to ask happy customers, right after a good experience, with a direct review link or QR code from your Google Business Profile. Don't offer discounts or freebies for reviews, because Google prohibits it. That's the whole strategy; the rest is making it a habit. Here's how I'd set it up.</p>

<h2>1. Get your review link or QR code</h2>
<p>You don't need a third-party tool for this. Google gives you a link for free:</p>
<ul>
<li>Sign in to your Google Business Profile at <a href="https://business.google.com" rel="noopener" target="_blank">business.google.com</a>.</li>
<li>Select <strong>Read reviews</strong>, then the option to get more reviews (the share icon).</li>
<li>Copy the link, or save the QR code. Google notes that QR codes can only be generated from a computer browser, not a phone.</li>
</ul>
<p>You'll need a verified profile first. If you haven't done that yet, <a href="/blog/how-do-i-verify-my-google-business-profile/">here's a plain guide to verifying your Google Business Profile</a>.</p>

<h2>2. Ask at the right moment</h2>
<p>Timing matters more than wording. The best moment is when the customer is pleased and the job is fresh in their mind:</p>
<ul>
<li>A plumber or electrician can send a text as they pack up, once the problem is fixed.</li>
<li>A salon or spa can ask at the till or in a follow-up message the same day.</li>
<li>A restaurant or cafe can put the QR code on the bill folder or the counter.</li>
<li>A photographer, contractor or coach can include the link in the thank-you email after delivery.</li>
</ul>
<p>A short, personal message works best. Something like: "Thanks so much for choosing us today. If you have a minute, a Google review really helps a small local business like ours. Here's the link." Keep it to a couple of sentences and make it easy to tap.</p>

<h2>3. Ask everyone, not just the people you expect to rave</h2>
<p>It's tempting to only message the customers you know loved you. I'd rather you ask everyone who had a normal experience with you. Reviews are supposed to reflect genuine experiences, and a profile with a natural mix of feedback is more believable to the next customer than a wall of identical five-star lines.</p>

<h2>4. Don't offer anything in exchange</h2>
<p>Google's help pages say that offering free or discounted goods or services in exchange for a review is strictly prohibited. That covers rewards for leaving a review, for changing one, or for removing a negative one. Reviews that Google suspects were influenced this way can be removed, and it isn't worth putting your profile at risk. Asking politely, with no reward attached, is fine.</p>

<h2>5. Reply to every review</h2>
<p>Replying shows future customers that a real person is paying attention. Google's own advice for replies is to keep them short and simple and stay professional. For a good review, a quick thank-you by name is plenty. For a negative one:</p>
<ul>
<li>Respond promptly and politely, using the reviewer's name.</li>
<li>Apologise where it's fair to, and acknowledge real mistakes.</li>
<li>Don't share the customer's private details or get into an argument in public.</li>
<li>Offer to continue the conversation offline, with a phone number or email.</li>
</ul>
<p>If a review looks fake or breaks Google's content policies, you can flag it from your profile rather than replying to it.</p>

<h2>6. Make asking automatic</h2>
<p>The businesses with plenty of reviews usually aren't better at asking; they've just made it a routine. A few ways to build the habit:</p>
<ul>
<li>Save your review link as a text shortcut on your phone.</li>
<li>Print the QR code on a small card, a receipt or a counter sign.</li>
<li>Add the link to your email signature and your invoices.</li>
<li>Put a "Leave us a Google review" button on your website, so happy visitors have an obvious next step.</li>
<li>If you use a CRM or booking system, send the link as part of your follow-up after each appointment. See <a href="/website-with-crm/">websites with a built-in CRM</a> and <a href="/online-booking-website/">online booking</a>.</li>
</ul>

<h2>7. Check that your profile is ready for new reviews</h2>
<p>New reviews help most when the rest of your profile is complete: correct hours, a clear primary category, real photos and a link to your website. For the full list, see my <a href="/blog/local-seo-checklist-small-business-bc/">local SEO checklist for small businesses in BC</a>.</p>

<h2>How many reviews do you need?</h2>
<p>There's no magic number. I'd focus on a steady trickle of recent, genuine reviews rather than a target. Two or three new ones a month from real customers looks healthier than fifty in a week followed by silence.</p>

<h2>How FreeSite Company can help</h2>
<p>When I build a site for a small business, I add a review button that points to your Google link and make sure your site details match your profile. The website is free to build, and you only pay $9/month (then $13/month after the first 3 months, or $89/year) if you keep it, month-to-month, cancel any time. You can see what's included on the <a href="/plans">plans page</a> and the <a href="/add-ons/">add-ons</a>, like online booking and a built-in CRM.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://support.google.com/business/answer/16816815" rel="noopener" target="_blank">Google Business Profile Help: Create a Google link or QR code to request reviews</a></li>
<li><a href="https://support.google.com/business/answer/3474122" rel="noopener" target="_blank">Google Business Profile Help: Read and reply to reviews</a></li>
</ul>
`,
  },
  {
    slug: "what-should-a-hair-salon-website-have",
    title: "What Should a Hair Salon Website Have? A Checklist",
    description:
      "What a hair salon or barbershop website needs to turn searches into bookings: a Book Now button, prices, stylist pages, a fast gallery and Google booking link.",
    date: "2026-11-17",
    excerpt:
      "A salon website has one job: get people booked. Here's the checklist I use for hair salons and barbershops, from the Book Now button to a Google booking link.",
    body: `
<p>A good hair salon website makes it easy to see what you offer, what it costs and how to book, all within a few seconds on a phone. Everything else supports that. Here's the checklist I work from when I build a site for a salon or barbershop.</p>

<h2>1. A Book Now button on every screen</h2>
<p>Most people looking for a haircut are on their phone and ready to act. Put a Book Now button in the header and again near the top of the home page, so nobody has to scroll or hunt for it. It can link to Fresha, Square, Vagaro or whatever booking tool you already use. If you'd rather have booking built into your own site, that's an <a href="/online-booking-website/">online booking add-on</a>. For the bigger picture, see <a href="/blog/how-do-i-add-online-booking-to-my-small-business-website/">How Do I Add Online Booking to My Business Website?</a></p>

<h2>2. A clear list of services and prices</h2>
<p>"Starting at" prices are fine. What frustrates people is having to message you to find out whether a cut is $40 or $120. Group your services (cuts, colour, treatments, beard trims), add rough durations, and note anything that changes the price, like hair length or a consultation first. A clear price list also means fewer calls and DMs that interrupt you mid-appointment.</p>

<h2>3. A short page for each stylist or barber</h2>
<p>Regulars book a person, not a salon. Give each stylist a photo, a few lines about what they love doing and a booking link that goes straight to their calendar. New clients find it much easier to pick someone when they can see who they'll be sitting with.</p>

<h2>4. A gallery that loads fast</h2>
<p>Your work is your best advertisement, but a slow, photo-heavy page makes people leave before they see it. Use your own photos of real cuts and colour (with the client's okay), compressed so they load quickly on mobile data. If a professional shoot is on your wish list, I also offer <a href="/add-ons/">photography and video</a>. If your current site is sluggish, <a href="/blog/why-is-my-website-slow-on-phones/">here's why it might be slow and how to fix it</a>.</p>

<h2>5. Your address, hours and parking, in plain text</h2>
<p>List your full address, opening hours, phone number and a map, plus the practical stuff: where to park, whether you take walk-ins, and your cancellation policy. Keep this as real text on the page rather than inside an image, so Google and screen readers can read it.</p>

<h2>6. A Google Business Profile that links to booking</h2>
<p>For a salon, many first impressions happen on Google Maps, before anyone visits your website. Google lets you add booking links to your Business Profile. In Google Search you select Booking, and in Google Maps you choose Edit profile and then the transaction type, then Add link and paste your booking URL. You can add up to 10 links per category and mark one as your preferred link.</p>
<p>One thing to watch: third-party booking links can sometimes show up on your profile automatically through partners, and you can't delete those from your profile settings. You'd contact the provider instead. If you haven't claimed your profile yet, start with <a href="/blog/how-do-i-verify-my-google-business-profile/">How Do I Verify My Google Business Profile?</a></p>

<h2>7. Reviews and a link to leave one</h2>
<p>Show a few genuine reviews, with the client's permission, and link to your Google profile so people can read more. Don't write or buy reviews. A simple "How was your visit? Leave us a review" link on your confirmation message or receipt is an easy way to collect real ones.</p>

<h2>8. Your Instagram, without relying on it</h2>
<p>Instagram is great for showing off your work, and a feed on your site keeps it feeling current. But your own website is the one place you control: you own the address, the content and the customer path. Social media alone isn't a full substitute, which I explain in <a href="/blog/do-i-need-a-website-if-i-have-facebook-instagram/">Do I Need a Website If I Already Have Facebook or Instagram?</a></p>

<h2>Write it the way clients search</h2>
<p>People type things like "balayage near me", "barber open Saturday" or "kids' haircut in Squamish". Use those plain words in your page titles, headings and service descriptions, and mention your town naturally. Add a short FAQ too: do you take walk-ins, how long does a colour appointment take, what's your cancellation policy, do you do consultations first. Every answer saves a phone call and makes booking feel safer for first-timers. My <a href="/blog/local-seo-checklist-small-business-bc/">local SEO checklist</a> covers the rest of the basics.</p>

<h2>What you can skip</h2>
<ul>
<li>Autoplay videos and music.</li>
<li>Pop-ups that cover the Book Now button.</li>
<li>Long "our story" pages. A short paragraph and a photo of the team is plenty.</li>
<li>A blog you won't keep up.</li>
</ul>

<h2>How FreeSite Company can help</h2>
<p>I'm Jeremy, a web designer in Squamish. I build salons and barbershops a custom, hand-coded website for free, with your services, prices and booking button front and centre. You see it finished before paying anything. If you keep it, it's $9/month (then $13/month after three months, or $89/year), month-to-month, cancel any time, and you own the code. You can see what I build for <a href="/free-website-for-salons-barbers/">salons and barbershops</a> if you'd like a look.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://support.google.com/business/answer/6218037" rel="noopener" target="_blank">Google Business Profile Help: Manage your local business links</a></li>
</ul>
`,
  },
  {
    slug: "should-i-get-a-dot-ca-or-dot-com-domain-for-my-canadian-business",
    title: "Should I Get a .ca or .com Domain for My Business?",
    description:
      "Should a Canadian small business pick a .ca or a .com? Who can register a .ca, what Google says about country domains, and how to choose and protect your name.",
    date: "2026-11-16",
    excerpt:
      "For most Canadian businesses serving Canadian customers, .ca is a solid first choice, and grabbing the .com too is a bonus. Here's how to decide.",
    body: `
<p>If your customers are mostly in Canada, a .ca domain is a perfectly good first choice, and it's the one I'd lean toward for a local business. If you already own the .com, or plan to sell well beyond Canada, a .com works just as well. The best answer is often both, pointing to the same website. Here's how I think it through with business owners.</p>

<h2>Who can register a .ca?</h2>
<p>Unlike .com, a .ca isn't open to everyone. The Canadian Internet Registration Authority (CIRA), which runs .ca, requires registrants to meet its Canadian Presence Requirements. In general that covers Canadian citizens and permanent residents, Canadian corporations and other Canadian organizations, and owners of a trademark registered in Canada. The exact categories are on CIRA's site, so check them there if your situation is unusual (a sole proprietor who recently moved, say, or a business owned from abroad).</p>
<p>For a typical Canadian small business, this is no obstacle. It's actually a small advantage: a .ca tells visitors you're a real Canadian business.</p>

<h2>What does Google say about .ca?</h2>
<p>Google's documentation says country-code domains like .ca are tied to a specific country and are a strong signal to both people and search engines that a site is meant for that country. It also notes that targeting a country can help rankings there. That's about relevance to Canadian searchers, not a magic ranking boost. A .ca won't beat a .com that has better pages, better reviews and a well-set-up <a href="/blog/how-do-i-verify-my-google-business-profile/">Google Business Profile</a>.</p>
<p>The reverse is also true. A .com doesn't stop a local business from ranking locally, as long as the site clearly shows where you work: your town, your service area, your address and phone number. My <a href="/blog/local-seo-checklist-small-business-bc/">local SEO checklist</a> covers those signals.</p>

<h2>When .ca is the better pick</h2>
<ul>
<li>You serve customers in one town, region or across Canada.</li>
<li>Your ideal .com is already taken by someone else (a different business, or a parked domain).</li>
<li>You want to look clearly Canadian, which matters to many shoppers, especially when prices are in Canadian dollars.</li>
</ul>

<h2>When .com is the better pick</h2>
<ul>
<li>You already own it and it's on your cards, truck and signage. Changing a well-known address costs more than it saves.</li>
<li>You sell to customers around the world.</li>
<li>You expect people to type your name from memory. Plenty of people still add .com by habit, so owning it avoids losing visitors to a typo.</li>
</ul>

<h2>Should I buy both?</h2>
<p>If the budget allows, registering both is a cheap way to protect your name. Pick one as your main address, then have the other redirect to it. That way a customer who types the wrong ending still lands on your site, and nobody else can pick up the look-alike name. It's optional, though. One good domain is enough to get started.</p>

<h2>How to choose the name itself</h2>
<ul>
<li><strong>Keep it short and easy to say.</strong> If you'd have to spell it out over the phone, it's too complicated.</li>
<li><strong>Use your business name</strong> where you can. It matches what's on your signs and your Google profile.</li>
<li><strong>Avoid hyphens and numbers.</strong> They're easy to mishear and mistype.</li>
<li><strong>Add your trade or town only if your name is taken.</strong> Something like yourname-squamish.ca is fine as a fallback.</li>
<li><strong>Check social handles</strong> so everything matches.</li>
</ul>

<h2>Make sure the domain is actually yours</h2>
<p>This is the part that bites people. Check three things:</p>
<ul>
<li>The registrant (the owner of record) is you or your business, not a former web designer or agency.</li>
<li>The contact email on the domain is one you still use, because renewal notices and transfer codes go there.</li>
<li>Auto-renew is on, and you know the renewal date and price. Renewal prices can differ from the first-year price, so look before you buy.</li>
</ul>
<p>If you ever lose the domain, you lose your website address and any email that uses it. I explain that connection in <a href="/blog/how-do-i-get-a-business-email-with-my-own-domain/">How Do I Get a Business Email With My Own Domain?</a></p>

<h2>Where to check availability</h2>
<p>You can search for a name at our <a href="/domains">domain search</a> to see if the .ca and .com are free. If you already own a domain elsewhere, you don't need to move it to use it with a website I build. I can point it at your site, and you can transfer it later if you wish.</p>

<h2>How FreeSite Company can help</h2>
<p>I'm Jeremy, a web designer in Squamish, BC. I build Canadian small businesses a custom, hand-coded website for free. You see it finished before paying anything, and if you keep it, it's $9/month (then $13/month after three months, or $89/year), month-to-month, cancel any time. You own the code. If you'd like help with a domain, I offer <a href="/domain-hosting/">domain hosting</a> as an add-on, along with <a href="/add-ons/">other upgrades</a>, so you don't have to untangle registrars on your own.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.cira.ca/en/resources/documents/domains/canadian-presence-requirements-registrants/" rel="noopener" target="_blank">CIRA: Canadian Presence Requirements for Registrants</a></li>
<li><a href="https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites" rel="noopener" target="_blank">Google Search Central: Managing multi-regional and multilingual sites</a></li>
</ul>
`,
  },
  {
    slug: "is-wordpress-really-free-what-a-wordpress-website-costs-canada",
    title: "Is WordPress Really Free? What a Site Actually Costs",
    description:
      "WordPress software is free, but a working website isn't. Here's what hosting, a domain, themes, plugins and upkeep add up to for a Canadian small business.",
    date: "2026-11-15",
    excerpt:
      "The WordPress software costs nothing, but hosting, a domain, plugins and updates do. Here's an honest look at what a WordPress site involves and the alternatives.",
    body: `
<p>Yes and no. The WordPress software itself is free: it's open source and licensed under the GPL. But a website needs somewhere to live, a domain name, a design, and someone to keep it updated, and those are where the costs come from. Here's what to expect so you can compare it with other options fairly.</p>

<h2>What's free about WordPress</h2>
<p>WordPress.org describes WordPress as open source software, licensed under the GPL (version 2 or later). That means you can download it, use it for any purpose and change it. Plenty of themes and plugins are free too.</p>
<p>That's the part people hear when they say "WordPress is free." It's true, but it's like saying a recipe is free: you still have to buy the groceries and cook the meal.</p>

<h2>What you pay for</h2>
<ul>
<li><strong>Hosting.</strong> Self-hosted WordPress needs a server. WordPress.org's requirements page recommends PHP 8.3 or greater, MariaDB 10.11 or greater (or MySQL 8.4 or greater) and HTTPS support. Hosts charge a monthly or yearly fee, and prices vary a lot by provider and plan.</li>
<li><strong>A domain name.</strong> Your <em>yourbusiness.ca</em> address is a separate yearly cost. You can <a href="/domains">search for one here</a>; domain hosting with us is $19/year.</li>
<li><strong>A theme.</strong> Free themes exist, but many businesses buy a premium theme or hire someone to customize one.</li>
<li><strong>Plugins.</strong> Contact forms, SEO tools, backups, security and online stores are usually plugins. Some are free, some are paid yearly subscriptions.</li>
<li><strong>Design and setup.</strong> Unless you're comfortable doing it yourself, someone has to build the pages, add your photos and set it up properly.</li>
<li><strong>Ongoing updates.</strong> WordPress, themes and plugins need regular updates.</li>
</ul>

<h2>WordPress.com is a different thing</h2>
<p>WordPress.com is a hosted service built on the WordPress software, and it has paid plans. At the time of writing its pricing page lists prices in US dollars, roughly US$4 to US$45 per month on yearly billing depending on the plan (Personal, Premium, Business and Commerce), and higher on month-to-month billing. Plugin installation is listed on the paid plans but not the free one. Prices change and vary by plan and billing term, so check the current page before deciding.</p>

<h2>The hidden cost: maintenance</h2>
<p>WordPress's own documentation says you should always update to the latest version, and to check that your plugins and themes are compatible before you do. Minor and security updates can apply automatically on many sites, but major releases need you to click "Update Now," and it recommends a backup first.</p>
<p>That's fine if you enjoy it, or have someone who does. If nobody is looking after the site, outdated plugins are a common way sites break. It's not a flaw in WordPress, just a job somebody has to own.</p>

<h2>When WordPress is a good fit</h2>
<ul>
<li>You publish a lot of content and want a mature editor and a huge plugin library.</li>
<li>You or a developer you trust will maintain it.</li>
<li>You need a specific plugin that only exists for WordPress.</li>
</ul>

<h2>When another route may suit you better</h2>
<ul>
<li>You'd rather not think about updates, hosting and plugin compatibility at all.</li>
<li>Your site is mainly there to be found, build trust and get calls, bookings or orders.</li>
<li>You want one predictable monthly cost instead of several small ones.</li>
</ul>
<p>If you're weighing platforms, my comparison of <a href="/blog/wix-vs-squarespace-vs-custom-website/">Wix, Squarespace and a custom website</a> covers the other common choices, and <a href="/blog/how-much-does-a-small-business-website-cost-canada/">what a small business website costs in Canada</a> puts the numbers side by side.</p>

<h2>Questions to ask before you choose</h2>
<p>Whatever platform you land on, a few questions will keep the real cost honest:</p>
<ul>
<li>Who will update the site, and how often? Is that included or extra?</li>
<li>Who handles backups and security, and what happens if the site goes down?</li>
<li>Do I own the site and the domain, and can I take them with me if I leave?</li>
<li>Which features need paid plugins or higher plans, and what do they cost per year?</li>
<li>If I need a change, can I reach a real person, and how quickly?</li>
</ul>
<p>Add up the yearly total, including the domain, then divide by twelve. That monthly number is the one worth comparing, not the headline price.</p>

<h2>How FreeSite Company is different</h2>
<p>I'm Jeremy, a web designer in Squamish, BC. I build you a custom, hand-coded website for free. You pay $9/month for the first three months, then $13/month, or $89/year, month-to-month, cancel any time, and only if you keep the site. Hosting, updates and security are handled for you, and you own the code. Bigger needs such as booking, a CRM or an online store are available as upgrades; see <a href="/add-ons/">add-ons</a> and <a href="/plans">plans</a>.</p>
<p>If you already have a WordPress site that's become a chore, or you're deciding for the first time, I'm happy to talk it through with no pressure, whichever way you go.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://wordpress.org/about/">WordPress.org: About</a></li>
<li><a href="https://wordpress.org/about/requirements/">WordPress.org: Requirements</a></li>
<li><a href="https://wordpress.org/documentation/article/updating-wordpress/">WordPress.org: Updating WordPress</a></li>
<li><a href="https://wordpress.com/pricing/">WordPress.com: Pricing</a></li>
</ul>
`,
  },
  {
    slug: "how-much-does-it-cost-to-sell-online-canada-shopify-vs-custom-store",
    title: "How Much Does It Cost to Sell Online in Canada?",
    description:
      "What does an online store really cost in Canada? A factual look at Shopify's plan prices, card processing fees, and a custom-built store for small businesses.",
    date: "2026-11-14",
    excerpt:
      "Platform fees, card fees and apps all add up. Here's how the costs of selling online break down in Canada, with approximate prices from Shopify and Stripe.",
    body: `
<p>Selling online in Canada costs you two things: the store itself (a monthly platform fee or a one-time build) and card processing on every sale, which is typically around 2.9% plus 30 cents. Everything else, such as apps, a domain and shipping, depends on what you sell. Below is how the numbers break down so you can compare options honestly. All prices are approximate and checked in November 2026; plans change, so confirm on each provider's site.</p>

<h2>Cost 1: The store platform</h2>
<p>Hosted store builders charge a monthly subscription. As an example, Shopify's Canadian pricing page currently lists these plans in Canadian dollars:</p>
<ul>
<li><strong>Basic:</strong> about $49/month paid monthly, or about $37/month if paid yearly.</li>
<li><strong>Grow:</strong> about $132/month monthly, or about $99/month yearly.</li>
<li><strong>Advanced:</strong> about $517/month monthly, or about $389/month yearly.</li>
<li><strong>Plus:</strong> from about $3,400/month.</li>
</ul>
<p>Shopify also advertises an introductory offer (a short free trial, then $1/month for the first three months). Other platforms, including Squarespace, Wix and WooCommerce on WordPress, have their own plan ladders and fees, and prices vary by plan, so it's worth pricing out the exact features you need rather than the headline number.</p>

<h2>Cost 2: Card processing</h2>
<p>Every card sale carries a fee. Stripe, one of the most common processors, lists 2.9% + $0.30 CAD for standard domestic card payments in Canada, with no monthly fee. Extra charges apply for manually entered cards (+0.5%), international cards (+0.8%) and currency conversion (+2%). Shopify's own payments rates on its Canadian plans run from roughly 2.8% + 30 cents on Basic down to 2.15% + 30 cents on Plus.</p>
<p>A quick example: on a $60 order at 2.9% + $0.30, the card fee is about $2.04. Not huge per order, but across a year it's a real cost, so it belongs in your pricing.</p>

<h2>Cost 3: The extras people forget</h2>
<ul>
<li><strong>Apps and plugins.</strong> Reviews, subscriptions, advanced shipping rules and email tools are often paid add-ons on hosted platforms.</li>
<li><strong>A domain name.</strong> You want <em>yourbusiness.ca</em>, not a platform address. You can <a href="/domains">search for one here</a>; domain hosting with us is $19/year.</li>
<li><strong>Photos.</strong> Good product photography does more for conversion than almost any setting.</li>
<li><strong>Shipping and packaging.</strong> Usually passed on to the customer, but plan for it.</li>
<li><strong>Taxes.</strong> GST/HST/PST rules depend on your sales and where you sell. I can't give tax advice; the Canada Revenue Agency and the BC government have the official rules.</li>
</ul>

<h2>Should you build a custom store instead?</h2>
<p>A custom-built store can avoid stacking a platform subscription and a pile of apps, because it only does what your business needs: products with sizes and colours, card checkout, stock counting, and pickup, local delivery or shipping options. The trade-off is that you rely on your web designer for changes, so choose someone who answers the phone.</p>
<p>That's how I do it at FreeSite Company: I build the site free, and you own the code. Online stores are an upgrade, and the details and per-sale terms are on the <a href="/ecommerce-website-canada/">online store page</a> and the <a href="/plans">plans page</a>. If you're coming from another platform, I can bring your products across.</p>

<h2>A simple way to compare</h2>
<p>Add up a year of costs for each option: platform fee x 12, plus expected card fees on your realistic sales, plus any apps and your domain. Then ask what happens if you want to leave. Can you take your products, pages and design with you? Owning your code makes that an easy answer.</p>
<p>If you're selling in person as well, or only a handful of items, a simple booking or enquiry flow may be all you need; see my post on <a href="/blog/how-do-i-add-online-booking-to-my-small-business-website/">adding online booking</a>.</p>

<h2>How FreeSite Company can help</h2>
<p>If you're weighing up selling online, send me a few of your products and I'll show you what a store could look like before you commit. No pressure, and you can always cancel any time on a month-to-month basis.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.shopify.com/ca/pricing" rel="noopener" target="_blank">Shopify Canada pricing</a></li>
<li><a href="https://stripe.com/en-ca/pricing" rel="noopener" target="_blank">Stripe pricing, Canada</a></li>
<li><a href="https://www.canada.ca/en/revenue-agency.html" rel="noopener" target="_blank">Canada Revenue Agency</a> (for GST/HST rules)</li>
</ul>
`,
  },
  {
    slug: "do-i-need-a-privacy-policy-on-my-small-business-website-canada",
    title: "Do I Need a Privacy Policy on My Business Website?",
    description:
      "Do you need a privacy policy on your small business website in Canada? A plain-language look at PIPEDA, BC's PIPA, what to include, and where to start.",
    date: "2026-11-13",
    excerpt:
      "If your website collects names, emails or phone numbers, a privacy policy is the sensible (and usually expected) thing to have. Here's what Canadian privacy law asks for and what to put in yours.",
    body: `
<p>If your website collects any personal information, such as names and emails from a contact form, booking details, or a newsletter sign-up, then yes, you should have a privacy policy. In Canada, private-sector privacy laws expect businesses to be open about how they handle personal information, and a policy page on your site is the easiest way to do that. I'm a web designer, not a lawyer, so treat this as a plain-language orientation and check the official sources below for your situation.</p>

<h2>Which law applies to my business?</h2>
<p>Canada's federal law is PIPEDA. The Office of the Privacy Commissioner says it covers organizations that collect, use or disclose personal information in the course of commercial activity, and it is built on 10 fair information principles, including accountability, consent, openness, limiting collection, safeguards and individual access.</p>
<p>Alberta, British Columbia and Quebec have their own private-sector laws that are considered substantially similar to PIPEDA, and organizations covered by those laws are generally exempt from PIPEDA for activity within that province. In BC, that law is the Personal Information Protection Act (PIPA). Which one applies to you can depend on where you operate and where your customers are, so if you sell across provincial lines it's worth reading the official guidance or asking a professional.</p>

<h2>What does BC's regulator say about policies?</h2>
<p>BC's Office of the Information and Privacy Commissioner says PIPA requires organizations to develop and follow policies and practices to meet their obligations, and to make those documents available on request. It also notes PIPA applies to businesses, charities, associations and non-profits in BC, and that the level of detail in your policy can depend on your size, how much personal information you handle and what you do with it. A one-person trades business doesn't need a 20-page document.</p>

<h2>What counts as personal information?</h2>
<p>The BC guidance describes it as information reasonably capable of identifying a particular individual. Examples it lists include name, address, financial information, date of birth, photographs of an individual and product preferences. On a typical small business site, that usually means:</p>
<ul>
<li>Names, emails and phone numbers from contact or quote forms.</li>
<li>Appointment details from <a href="/blog/how-do-i-add-online-booking-to-my-small-business-website/">online booking</a>.</li>
<li>Customer details collected for orders or deliveries.</li>
<li>Email addresses collected for a newsletter. (Sending marketing emails has its own rules; see <a href="/blog/can-i-email-customers-without-permission-canada-casl/">my CASL post</a>.)</li>
</ul>

<h2>What to put in a small business privacy policy</h2>
<p>The BC guidance organizes a policy under headings based on common privacy principles. Translated into plain language for a small site, cover these:</p>
<ul>
<li><strong>Who is responsible.</strong> Name a person (often you) and give a contact email or phone number.</li>
<li><strong>What you collect and why.</strong> Be specific: "your name and email so we can reply to your quote request."</li>
<li><strong>Consent.</strong> How people agree to you using their information, and how they can say no or withdraw.</li>
<li><strong>Who you share it with.</strong> For example your booking tool, payment processor or email service.</li>
<li><strong>How long you keep it.</strong> Only as long as you need it.</li>
<li><strong>How you protect it.</strong> Passwords, access limits, reputable tools.</li>
<li><strong>How people can see or correct their information</strong>, and how to make a complaint.</li>
</ul>

<h2>Where to put it</h2>
<p>Link your privacy policy in your website footer so it's reachable from every page, and link it right next to any form that collects information ("By submitting, you agree to our privacy policy"). Keep the wording human. A policy nobody can understand doesn't help your customers or you.</p>

<h2>Practical habits that matter more than the page</h2>
<ul>
<li><strong>Collect less.</strong> If you don't need a customer's birthday or home address, don't ask.</li>
<li><strong>Know where the data lives.</strong> Contact form emails, booking tools, spreadsheets, a CRM. If someone asks what you hold on them, you should be able to find it.</li>
<li><strong>Use tools you trust</strong> and check where they store data and what they do with it.</li>
<li><strong>Have a plan for a mistake.</strong> BC's regulator publishes a privacy breach quick reference guide for small and medium-sized businesses, which is a good thing to read before you need it.</li>
</ul>

<h2>Can I just copy another business's policy?</h2>
<p>I wouldn't. Their business collects different information with different tools, and copying can leave you promising things you don't do. Use the regulator's guidance as your checklist, write it for your own business, and update it when you add something new such as booking, a store or a CRM. For anything complicated, such as health information, children's data or customers outside Canada, get proper advice.</p>

<h2>How I can help</h2>
<p>When I build a site for a Canadian small business, I can help you think through where a privacy page belongs and when a new feature like <a href="/online-booking-website/">online booking</a> means it needs an update. You can see <a href="/plans">how the free website works</a>, and it's month-to-month, cancel any time. If you'd rather write the policy yourself, the sources below are the best place to start.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/pipeda_brief/">Office of the Privacy Commissioner of Canada: PIPEDA in brief</a></li>
<li><a href="https://www.oipc.bc.ca/documents/guidance-documents/2164">BC OIPC: Developing a privacy policy under PIPA (March 2019)</a></li>
<li><a href="https://www.oipc.bc.ca/documents/guidance-documents/3134">BC OIPC: Privacy breach quick reference guide for small and medium-sized businesses</a></li>
</ul>
`,
  },
  {
    slug: "how-do-i-add-online-booking-to-my-small-business-website",
    title: "How Do I Add Online Booking to My Business Website?",
    description:
      "How to add online booking to your small business website: what it does, what to look for, how to link it from Google, and when a phone call is still fine.",
    date: "2026-11-12",
    excerpt:
      "Online booking lets customers pick a time on your website without phoning or messaging first. Here's how it works, what to check before you choose a tool, and how to get it in front of customers.",
    body: `
<p>To add online booking to your website, you choose a booking tool (or have one built into your site), list your services and opening hours, and put a clear "Book now" button on your pages. Customers then pick an available time themselves, and the booking lands in your calendar. You can do this on almost any website, whether you use a booking app, a website builder's built-in feature, or a custom-built site.</p>

<h2>Who actually benefits from online booking?</h2>
<p>Booking works best when you sell appointments or fixed time slots: salons and barbers, massage and physio clinics, fitness classes, tours, cleaners, mechanics, photographers. It matters less if every job needs a site visit and a custom quote first. In that case a quote request form is usually the better front door.</p>
<p>If you're in one of those appointment businesses, see how this fits on my pages for <a href="/free-website-for-salons-barbers/">salons and barbers</a> and <a href="/free-website-for-wellness-clinics/">wellness clinics</a>, or the general <a href="/online-booking-website/">online booking website</a> page.</p>

<h2>What good online booking does</h2>
<ul>
<li><strong>Works when you're closed.</strong> Customers book at 10 pm from the couch instead of waiting until you answer the phone.</li>
<li><strong>Cuts the back-and-forth.</strong> No more "does Thursday at 2 work?" message chains.</li>
<li><strong>Collects the details you need up front</strong>, such as service type, contact info and any notes.</li>
<li><strong>Sends reminders</strong>, which can reduce no-shows. How much depends on your business, so I won't promise a number.</li>
<li><strong>Avoids double-booking</strong> by syncing with your calendar.</li>
</ul>

<h2>What to check before choosing a booking tool</h2>
<ul>
<li><strong>Can you export your customer list?</strong> Your customers are your asset. Make sure you can take their details with you if you switch tools.</li>
<li><strong>Does it match your services?</strong> Different durations, buffer time between appointments, multiple staff, classes with limited spots.</li>
<li><strong>Calendar sync.</strong> It should connect to the calendar you already use.</li>
<li><strong>Payments and deposits.</strong> If you need deposits to cut down on no-shows, check which payment processors it supports and what fees apply. Processor fees vary by plan, so read the provider's current Canadian pricing page.</li>
<li><strong>Looks and works on a phone.</strong> Most people will book from their phone, so try it yourself first. If your site is slow on mobile, read <a href="/blog/why-is-my-website-slow-on-phones/">why websites are slow on phones</a>.</li>
<li><strong>Total cost.</strong> Some tools charge per staff member, per booking, or by plan tier. Add it up for your real volume, and check current prices on the provider's own site, since they change.</li>
<li><strong>Privacy.</strong> You'll be collecting names, phone numbers and sometimes health-related notes. Collect only what you need and have a privacy policy that says what you do with it.</li>
</ul>

<h2>Where to put the booking button</h2>
<p>Put "Book now" where people already make decisions, and make it the same wording everywhere:</p>
<ul>
<li>At the top of your home page and in your menu or header.</li>
<li>On every service page, next to the service it books.</li>
<li>On your contact page, alongside your phone number for people who prefer to call.</li>
<li>In your email signature and on social media bio links.</li>
</ul>

<h2>Link your booking page from Google</h2>
<p>Your Google Business Profile can include a booking link. Google's help page says you can add booking links to your profile (up to 10 links per category), and that these local business links can't be added through the API or a spreadsheet upload, so you add them yourself in your profile. Some booking providers also offer a direct "Book" button on Google through Reserve with Google, but that's only available through select providers, so check whether the tool you're considering supports it. If your profile isn't verified yet, start with my guide on <a href="/blog/how-do-i-verify-my-google-business-profile/">verifying your Google Business Profile</a>.</p>

<h2>When a phone number is still the right answer</h2>
<p>Online booking isn't mandatory. If you do a handful of jobs a week, each one is different, and customers expect to talk to you first, a prominent phone number and a short contact form can do the job. Many businesses also keep both: booking for the routine stuff, a phone call for anything complicated. Whatever you choose, make sure your phone number is tappable on mobile.</p>

<h2>A simple way to start</h2>
<ol>
<li>List your three most common services and how long each takes.</li>
<li>Set realistic opening hours, with a buffer between appointments.</li>
<li>Pick one booking tool and test it from your own phone, start to finish.</li>
<li>Add the button to your site and your Google Business Profile.</li>
<li>Review after a month: which services get booked, and where do people drop off?</li>
</ol>

<h2>How FreeSite Company can help</h2>
<p>I build custom, hand-coded websites for Canadian small businesses for free. You pay $9/month (then $13/month after the first three months) or $89/year only if you keep it, month-to-month, cancel any time, and you own the code. Online booking is one of the upgrades I can add, along with a built-in CRM so booking enquiries and customer details sit in one place. You can see everything on the <a href="/add-ons/">add-ons page</a> or the <a href="/plans">plans page</a>.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://support.google.com/business/answer/6218037">Google Business Profile Help: Manage your local business links</a></li>
</ul>
`,
  },
  {
    slug: "how-do-i-get-a-business-email-with-my-own-domain",
    title: "How Do I Get a Business Email With My Own Domain?",
    description:
      "How to set up a professional email address like you@yourbusiness.ca: what you need, the main options, what to set up so it lands in inboxes, and what to avoid.",
    date: "2026-11-11",
    excerpt:
      "To get an email like you@yourbusiness.ca you need a domain and an email host. Here's how the pieces fit together, your options, and the settings that keep your mail out of spam.",
    body: `
<p>To get a business email address like <strong>you@yourbusiness.ca</strong>, you need two things: a domain name you own, and an email service that handles mail for that domain. You then point the domain's email (MX) records at the service and create a mailbox. Your website and your email are separate services that share one domain, so you can set up email whether or not your site is finished.</p>

<h2>Why bother with your own domain</h2>
<p>A Gmail or Hotmail address works, but it tells customers nothing about your business. An address on your own domain looks established, is easier to remember, and stays with you if you ever change email providers. If you also have a website, your email and web address match, which helps people trust a quote request or invoice from you.</p>

<h2>Step 1: Own your domain</h2>
<p>Everything starts with the domain. Search for the name you want, register it in your own name (or your business's), and keep the login somewhere safe. If a previous web person registered it for you, ask who the registrant is. You want to be able to log in yourself. You can check availability on my <a href="/domains">domain search</a>; domains are $19/year with me.</p>

<h2>Step 2: Choose an email host</h2>
<p>Domain registration doesn't automatically include a mailbox. Your common options:</p>
<ul>
<li><strong>Google Workspace:</strong> Gmail with your own domain, plus calendar, Drive and Meet. Google's pricing page lists custom business email as included on all of its plans, and storage per user depends on the plan (30 GB on Starter at the time of writing).</li>
<li><strong>Microsoft 365:</strong> Outlook-style email on your domain, popular if you already live in Word and Excel.</li>
<li><strong>Email bundled with your domain or hosting:</strong> usually the cheapest and fine for a one-person business with light needs.</li>
</ul>
<p>Prices change and vary by plan, billing term and currency, so check the provider's current pricing page for your region before deciding. I haven't quoted figures here for that reason.</p>

<h3>Which one should you pick?</h3>
<ul>
<li>If you already use Gmail and Google Calendar every day, Google Workspace is the least friction.</li>
<li>If your accountant or clients send you Office documents all day, Microsoft 365 may fit better.</li>
<li>If you just need <em>one</em> address that forwards or receives mail, the simpler option is often enough.</li>
</ul>

<h2>Step 3: Point your domain at the email service</h2>
<p>Your email host will give you a list of DNS records, mainly MX records, to add in your domain's DNS settings. That's the part that tells the internet where to deliver mail for your domain. It's copy and paste, but one typo means mail goes missing, so double-check each value. Keep any existing email working until the new one is confirmed, especially if you're moving off an old address.</p>

<h2>Step 4: Set up SPF, DKIM and DMARC</h2>
<p>These three records help prove your email really comes from you, so it doesn't end up in spam. According to Google's sender guidelines:</p>
<ul>
<li><strong>SPF</strong> lists the services allowed to send email for your domain. Include every one that sends for you, such as your invoicing app or newsletter tool.</li>
<li><strong>DKIM</strong> adds a signature that lets receiving servers verify the message came from the domain owner.</li>
<li><strong>DMARC</strong> tells receivers what to do when a message fails those checks.</li>
</ul>
<p>Google says all senders must use SPF or DKIM, and bulk senders (over 5,000 messages a day to Gmail) must use all three. Google recommends setting up all three for every domain, and says unauthenticated messages may be marked as spam or rejected. A small business rarely sends that much, but setting all three up once is cheap insurance.</p>

<h2>Step 5: Use it everywhere</h2>
<ul>
<li>Put the new address on your website, Google Business Profile, invoices, quotes and business cards.</li>
<li>Set it up on your phone and computer, and add a signature with your name, phone number and website.</li>
<li>Make your contact form send to it, and reply from it.</li>
</ul>
<p>If you send newsletters or promotions to customers, read my guide on <a href="/blog/can-i-email-customers-without-permission-canada-casl/">emailing customers under CASL</a> first.</p>

<h2>Common mistakes</h2>
<ul>
<li><strong>Using a free address as your only business address.</strong> It works, but it looks less established and the address isn't yours to keep.</li>
<li><strong>Not owning the domain.</strong> If it's registered in someone else's name, you can lose your email and website together.</li>
<li><strong>Skipping the authentication records.</strong> Mail may still send, but more of it lands in spam.</li>
<li><strong>Everyone sharing one login.</strong> Make a mailbox per person, or use a shared inbox such as info@ or hello@.</li>
</ul>

<h2>How FreeSite Company can help</h2>
<p>I register domains, set up email at your domain, and build your website for free. You pay $9/month (then $13/month after three months) or $89/year only if you keep it, month-to-month, cancel any time. You can see what's available on the <a href="/add-ons/">add-ons page</a> or the <a href="/plans">plans page</a>. If you'd like me to look after the DNS records so you don't have to, just ask.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://support.google.com/a/answer/81126">Google: Email sender guidelines</a></li>
<li><a href="https://workspace.google.com/intl/en_ca/pricing">Google Workspace pricing and plans</a></li>
</ul>
`,
  },
  {
    slug: "how-do-i-verify-my-google-business-profile",
    title: "How Do I Verify My Google Business Profile? A Plain Guide",
    description:
      "How to claim and verify your Google Business Profile in Canada: the verification methods Google offers, how long it takes, and what to fix if you get stuck.",
    date: "2026-11-10",
    excerpt:
      "Verifying your Google Business Profile means proving to Google that you run the business, usually by phone, email, video or postcard. Here's how it works and how long to expect it to take.",
    body: `
<p>To verify a Google Business Profile, you claim your business on Google, then prove you're the real owner using whichever method Google offers you: a phone or text code, an email, a live video call, a video recording or a postcard in the mail. Google decides which options you see, and you can't change them. Most mailed codes arrive within 14 days, and Google says review after you finish the steps can take up to 5 business days.</p>

<h2>Why verification matters</h2>
<p>An unverified profile can't manage its details properly, and it's the profile that appears when someone nearby searches for what you do. If you want to show up on the map with your hours, photos and website link, verification is the step that gives you control. My <a href="/blog/local-seo-checklist-small-business-bc/">local SEO checklist for BC</a> covers what to do once you're verified.</p>

<h2>The verification methods Google offers</h2>
<p>According to Google's help pages, the options depend on your business type, public information, region and hours:</p>
<ul>
<li><strong>Phone or text:</strong> you need to answer the business phone or receive a text. Automated phone menus (IVR systems) won't receive the code, so answer with a real person or a direct line.</li>
<li><strong>Email:</strong> make sure you can open the email address shown on the verification screen.</li>
<li><strong>Live video call:</strong> only offered for some businesses, and only during your business hours. You're asked to show your location and proof you run the business.</li>
<li><strong>Video recording:</strong> offered where eligible, with instructions inside the verification flow.</li>
<li><strong>Postcard:</strong> not available for every business. Most codes arrive within 14 days and expire after 30.</li>
</ul>
<p>Some profiles verify instantly if your website is already verified in Google Search Console, or through bulk verification for multi-location businesses.</p>

<h2>Step by step</h2>
<ul>
<li>Search for your business name on Google. If it already has a listing, you can claim it; if not, add it.</li>
<li>Enter your business name exactly as it appears on your sign, website and stationery.</li>
<li>Add your address, or a service area if you travel to customers.</li>
<li>Choose the category that best describes your main service.</li>
<li>Pick from the verification options shown and follow the prompts.</li>
</ul>

<h2>Get the details right first</h2>
<p>Most verification trouble comes from profile details that don't meet Google's guidelines. A few worth knowing:</p>
<ul>
<li><strong>Name:</strong> it should reflect your real-world business name. Google says extra information such as taglines, hours or phone numbers doesn't belong in it, and stuffing it can lead to suspension.</li>
<li><strong>Address:</strong> use a real location. Google says P.O. boxes and mailboxes at remote locations aren't acceptable, and a virtual office where you don't actually operate isn't eligible.</li>
<li><strong>Service-area businesses:</strong> if you go to customers' locations, Google says to hide your address, and to keep your service area within about two hours of driving time from where you're based.</li>
<li><strong>Home-based businesses:</strong> Google's guidance is to clear the address from your profile if you work from home and don't welcome customers there.</li>
</ul>
<p>If you're verifying by postcard, don't edit your name, address or category while you wait. Google warns the code won't work if you do.</p>

<h2>If you get stuck</h2>
<ul>
<li>Check that the phone number or email you're using is one you can actually answer or open.</li>
<li>Make sure the details match your website, so everything lines up in one place.</li>
<li>If the postcard code expired after 30 days, request a new one.</li>
<li>Give the review up to 5 business days before starting over, since repeat attempts can slow things down.</li>
</ul>

<h2>Tie it to your website</h2>
<p>Your website and your profile should agree on your name, phone number, address or service area, and hours. That consistency is what helps customers trust you, and it's a clear signal for local search. Having your website at your own domain also helps, and I explain that in <a href="/domain-hosting/">domain hosting</a>. If you're not sure what to put on the site itself, see <a href="/blog/what-pages-does-a-small-business-website-need/">what pages a small business website needs</a>.</p>

<h2>How FreeSite Company can help</h2>
<p>I'm Jeremy, a web designer in Squamish. I build Canadian small businesses a custom, hand-coded website for free, and you pay $9/month (then $13/month after three months, or $89/year) only if you keep it, month-to-month, cancel any time. Google Business Profile setup is one of the <a href="/add-ons/">add-ons</a> if you'd rather hand it over. No pressure either way, and the Google steps above work whether or not we ever work together.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://support.google.com/business/answer/7107242" rel="noopener" target="_blank">Google Business Profile Help: Verify your business</a></li>
<li><a href="https://support.google.com/business/answer/3038177" rel="noopener" target="_blank">Google Business Profile Help: Guidelines for representing your business on Google</a></li>
</ul>
`,
  },
  {
    slug: "can-i-email-customers-without-permission-canada-casl",
    title: "Can I Email Customers Without Permission in Canada?",
    description:
      "A plain-English look at CASL for small businesses: express vs implied consent, what every marketing email must include, and how fast to honour an unsubscribe.",
    date: "2026-11-09",
    excerpt:
      "Usually not: Canada's anti-spam law (CASL) requires consent before you send marketing emails. Here's what that means for a small business with a website.",
    body: `
<p>In most cases, no. Canada's anti-spam legislation (CASL) says you need the recipient's consent before sending a commercial electronic message, and that consent can be express or implied. That covers emails and texts that encourage someone to buy or take part in something commercial. I'm a web designer, not a lawyer, so treat this as a plain-language overview and check the government pages linked at the bottom for your own situation.</p>

<h2>Express consent</h2>
<p>Express consent means someone has clearly agreed, in writing or verbally, to receive your messages. A newsletter sign-up box on your website is the classic example. According to the Government of Canada, express consent doesn't expire unless the person withdraws it.</p>
<p>The key word is "clearly". A box that's already ticked, or an email address you found online, isn't the same as someone saying "yes, please contact me". Keep a record of when and how each person signed up, because the sender is the one who has to be able to show consent.</p>

<h2>Implied consent</h2>
<p>Implied consent only applies in specific situations set out in the law, such as an existing business relationship. The Government of Canada's guidance gives two time limits to know:</p>
<ul>
<li><strong>Up to 2 years</strong> after a purchase, for example.</li>
<li><strong>6 months</strong> after an inquiry or application, such as someone asking you for a quote.</li>
</ul>
<p>So if a customer bought from you last spring, you may be able to email them for a while. A person who filled in your contact form eight months ago is a different story. If your situation doesn't fit one of the categories in the law, you can't rely on implied consent.</p>

<h2>What every marketing email must include</h2>
<p>Even with consent, each message needs:</p>
<ul>
<li>Your business name, and the name of anyone you're sending on behalf of.</li>
<li>A mailing address, plus a phone number, email address or website address.</li>
<li>Contact details that stay valid for at least 60 days after you send.</li>
<li>A clear, easy unsubscribe mechanism.</li>
</ul>

<h2>Unsubscribes need to be fast</h2>
<p>The Act says an unsubscribe request must be acted on no later than 10 business days after it's sent, and the Government of Canada notes it must be at no cost to the person. Put the unsubscribe link somewhere visible and make sure the list you use actually removes people.</p>

<h2>What this means for your website</h2>
<p>Your website is usually where consent starts, so it's worth setting up properly:</p>
<ul>
<li>Add a newsletter sign-up form that's unticked by default, with a sentence saying what people will get and how often.</li>
<li>On your contact or quote form, keep "we'll reply to your enquiry" separate from "add me to your newsletter". A reply to a question is one thing; a monthly promotion is another.</li>
<li>Keep a record of when each person signed up.</li>
<li>Put your business name and mailing address in the footer of every email.</li>
</ul>
<p>If you track leads in a <a href="/website-with-crm/">built-in CRM</a>, record how each person came to you and when, so you know who you can email and who has asked to stop. It also helps to send from an address at your own domain; I cover that in <a href="/domain-hosting/">domain hosting</a> and the <a href="/add-ons/">add-ons</a> page.</p>

<h2>Not everything is a marketing email</h2>
<p>Your replies to someone's question, an appointment confirmation, or a receipt for something they bought are generally treated differently from promotions. If you're unsure which side a message falls on, the official CASL pages are the place to check, and a lawyer is the right person for anything borderline.</p>

<h2>How FreeSite Company can help</h2>
<p>I'm Jeremy, a web designer in Squamish. I build Canadian small businesses a custom, hand-coded website for free, and you pay $9/month (then $13/month after three months, or $89/year) only if you keep it, month-to-month, cancel any time. I can set up sign-up forms, a contact form that sends enquiries straight to you, and a CRM or online booking if you want one. If you'd like to see what that looks like, you're welcome to take a look at <a href="/plans">the plans</a>.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://ised-isde.canada.ca/site/canada-anti-spam-legislation/en/getting-consent-send-email" rel="noopener" target="_blank">Government of Canada: Getting consent to send emails</a></li>
<li><a href="https://laws-lois.justice.gc.ca/eng/acts/E-1.6/index.html" rel="noopener" target="_blank">Justice Laws: An Act respecting the promotion of efficiency and adaptability of the Canadian economy (CASL, S.C. 2010, c. 23)</a></li>
</ul>
`,
  },
  {
    slug: "what-should-a-plumber-website-have",
    title: "What Should a Plumber's Website Have? A Trades Checklist",
    description:
      "What a plumber, electrician or HVAC website needs to win calls: tap-to-call, service pages, a proper service area on Google, licences, photos and speed.",
    date: "2026-11-08",
    excerpt:
      "A plumber's website needs to do one thing well: get the phone ringing. Here's the checklist I use for plumbers, electricians and HVAC businesses.",
    body: `
<p>A good plumber's website makes it effortless to call you, proves you're licensed and trustworthy, and shows every town you serve. Everything else is a bonus. The same goes for electricians, HVAC techs and most other trades. Here's the checklist I work from when I build a site for a trades business.</p>

<h2>1. A tap-to-call number at the very top</h2>
<p>Someone with water on their floor isn't browsing. They're on their phone, probably stressed, and they'll call the first business that looks real. Put your phone number in the header of every page as a tap-to-call link, and add a big call button on the home page. If you offer emergency or same-day service, say so right there, along with your hours.</p>

<h2>2. A page for each service</h2>
<p>"Plumbing services" is not how people search. They type "hot water tank replacement", "drain cleaning" or "furnace repair". Give each main service its own page with a plain description of what you do, what's involved, how quickly you can come out and, if you're comfortable, a starting price or what affects the price. One page per service gives Google a clear match for each search. I cover the wider page list in <a href="/blog/what-pages-does-a-small-business-website-need/">What Pages Does a Small Business Website Need?</a></p>

<h2>3. Your service area, spelled out</h2>
<p>List every town and neighbourhood you cover, in real sentences on your site. If you're in Squamish and also work in Whistler, Pemberton and North Vancouver, say so.</p>
<p>The same applies on Google. If you travel to customers rather than welcome them at a shop, Google says you should remove your address from your Business Profile. You can add up to 20 service areas, set by city, postal code or similar, and Google advises keeping them within about two hours' driving time of your location. You can't define an area as a radius around your business. Details are in Google's help page, linked below. My <a href="/blog/local-seo-checklist-small-business-bc/">local SEO checklist</a> covers the rest of the Business Profile setup.</p>

<h2>4. Licences, insurance and guarantees</h2>
<p>Trades are one of the few businesses where customers let you into their home, so trust matters more than almost anywhere. Show your trade qualifications and licence details, that you're insured, and any workmanship guarantee. Check your regulator's requirements for what you must display or say in advertising, and rely on them rather than me for that.</p>

<h2>5. Real photos of real work</h2>
<p>Stock photos of smiling people in clean uniforms don't earn trust. Photos of your actual van, your team and finished jobs do. Before-and-after shots of a bathroom, a panel upgrade or a new furnace work well. Ask the customer's permission before you post anything that shows their home.</p>

<h2>6. Reviews you can point to</h2>
<p>Pull in a few genuine reviews, with the customer's name if they've agreed, and link to your Google profile so people can read the rest. Don't invent or buy reviews. Ask happy customers for one right after the job while it's fresh.</p>

<h2>7. A fast site that works on weak signal</h2>
<p>Trades calls often come from basements, crawl spaces and rural roads with a poor connection. Heavy page builders and giant photos make a site crawl. A lean, hand-coded site with compressed images loads quickly almost anywhere. If your current site drags, see <a href="/blog/why-is-my-website-slow-on-phones/">Why Is My Website Slow on Phones?</a></p>

<h2>8. An easy way to ask for a quote or book</h2>
<p>Not everyone wants to call, especially for non-urgent work. Add a short form (name, phone, what you need, postal code) and make sure enquiries reach you straight away. If you'd like customers to book a time or get automatic follow-up, <a href="/online-booking-website/">online booking</a> and a <a href="/website-with-crm/">built-in CRM</a> can handle that as add-ons.</p>

<h2>Put the right words on each page</h2>
<p>Write the way you'd explain the job to a neighbour. Say what the problem looks like ("no hot water", "breaker keeps tripping", "furnace blowing cold air"), what you do about it, and what happens next: you call, you book a time, someone arrives. Plain steps reassure people who've never hired a tradesperson before, and they use the same words customers type into Google.</p>
<p>Add a short FAQ to each service page too: how fast can you come, do you give quotes in advance, what areas do you cover, do you work evenings and weekends. Every answer is one less reason to hesitate before calling.</p>

<h2>What you can skip</h2>
<ul>
<li>A blog you won't keep up.</li>
<li>Autoplay videos, sliders and pop-ups.</li>
<li>Long "about our company history" pages. A short, honest paragraph and a photo of you is enough.</li>
</ul>

<h2>How FreeSite Company can help</h2>
<p>I'm Jeremy, a web designer in Squamish. I build plumbers, electricians and HVAC businesses a custom, hand-coded website for free. You see it finished before paying anything, and it's $9/month (then $13/month after three months, or $89/year), month-to-month, cancel any time, only if you keep it. You own the code. There's more on what I build for <a href="/free-website-for-trades/">trades businesses</a> if you'd like a look.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://support.google.com/business/answer/9157481" rel="noopener" target="_blank">Google Business Profile Help: Service-area businesses</a></li>
</ul>
`,
  },
  {
    slug: "what-pages-does-a-small-business-website-need",
    title: "What Pages Does a Small Business Website Need?",
    description:
      "The pages every small business website needs, and the ones you can skip: home, services, about, contact, reviews, FAQ and more, with what to put on each.",
    date: "2026-10-21",
    excerpt:
      "Most small business sites need five or six pages, not twenty. Here's what each one is for, what to put on it, and which pages you can safely skip.",
    body: `
<p>One of the first things people ask when we start a build is "how many pages do I need?" For most small businesses the answer is fewer than you think. A tight, five-page site that answers your customers' questions beats a sprawling one that nobody finishes reading.</p>

<h2>1. Home</h2>
<p>Your homepage has one job: tell someone in a few seconds what you do, where you do it, and how to get started. That means:</p>
<ul>
<li>A clear headline that says what you do and where ("Emergency plumbing in Squamish", not "Welcome to our website").</li>
<li>A button to the main action: call, book, get a quote or order.</li>
<li>A short list of your main services, each linking to more detail.</li>
<li>Something that builds trust: real reviews, photos of your actual work, or how long you've been around.</li>
</ul>

<h2>2. Services (or Menu, or Shop)</h2>
<p>This is where people decide whether you do what they need. If you offer a few distinct services, give each one its own page. It's better for customers, and it's better for Google, because each page can target the way people actually search ("deck builder Squamish", "brake repair Whistler"). Include what's included, who it's for, and prices or a starting price if you can.</p>

<h2>3. About</h2>
<p>People buy from people. A short, honest About page with a real photo of you or your team does more than a paragraph of buzzwords. Say who you are, how you got started, where you work, and why someone should trust you.</p>

<h2>4. Contact</h2>
<p>Make it impossible to miss:</p>
<ul>
<li>A phone number that's tappable on a phone.</li>
<li>A short form (name, email or phone, message). The fewer fields, the more people finish it.</li>
<li>Your address and a map if customers come to you, or the areas you serve if you go to them.</li>
<li>Your hours.</li>
</ul>
<p>Put your phone number and a contact button in the header of every page, too.</p>

<h2>5. Reviews or Work</h2>
<p>Real reviews from real customers, or photos of real jobs, are the most persuasive thing on any small business site. Pull reviews from Google with the customer's name, and keep them honest. Never make them up. For trades, landscapers and contractors, a gallery of finished projects does the same job.</p>

<h2>6. FAQ (optional, but worth it)</h2>
<p>Every question you answer on the phone is a candidate: Do you serve my area? How much does it cost? How long does it take? Do you direct-bill? A good FAQ saves you time, helps customers decide, and can show up directly in Google results.</p>

<h2>Pages you can probably skip</h2>
<ul>
<li><strong>A blog you won't update.</strong> A blog with one post from 2021 looks abandoned. Only start one if you'll keep it going.</li>
<li><strong>A "News" page.</strong> Same problem.</li>
<li><strong>Separate pages for every staff member</strong>, unless you're a clinic or salon where people book a specific person.</li>
<li><strong>A "Testimonials" page nobody visits.</strong> Put reviews where people are deciding, on your home and service pages.</li>
</ul>

<h2>Pages you might need</h2>
<ul>
<li><strong>Service area pages</strong> if you work in several towns and want to show up in each.</li>
<li><strong>Booking</strong> if you take appointments, ideally built into the site rather than a link to a separate app.</li>
<li><strong>Privacy policy</strong> if you collect personal information through forms or run ads.</li>
</ul>

<h2>Want it built for you?</h2>
<p>Every FreeSite Company build includes the pages your business actually needs, written in plain language and set up for local search. The build is free, you see it before you pay anything, and you only pay $9 a month if you keep it.</p>
`,
  },
  {
    slug: "why-is-my-website-slow-on-phones",
    title: "Why Is My Website Slow on Phones? (And How to Fix It)",
    description:
      "A slow website loses customers before they see your prices. The most common reasons small business sites are slow on phones, how to test yours, and how to fix it.",
    date: "2026-10-21",
    excerpt:
      "Huge photos, too many apps and bloated templates: the usual reasons a small business site crawls on a phone, how to test yours for free, and what actually fixes it.",
    body: `
<p>Most people visiting a small business website are on their phone, often on a patchy mobile connection. If your site takes ages to load, a lot of them leave before they see what you do. Here's why sites get slow, and what to do about it.</p>

<h2>First, test it</h2>
<p>Google's free <strong>PageSpeed Insights</strong> tool tests your site on a simulated phone and tells you what's slowing it down. Run your homepage and your most important service page. Don't obsess over the score; look at the list of problems it gives you. And try your own site on your own phone, on mobile data, not your office Wi-Fi.</p>

<h2>Reason 1: Huge photos</h2>
<p>This is the number one cause we see. A photo straight off a modern phone or camera can be several megabytes. Uploaded as-is, one hero image can weigh more than the rest of the site combined.</p>
<p><strong>The fix:</strong> resize photos to the size they're actually shown (rarely more than about 2000 pixels wide), compress them, and use modern formats like WebP. Images below the first screen should be "lazy loaded" so they only download when someone scrolls to them.</p>

<h2>Reason 2: Too many plugins, widgets and apps</h2>
<p>Every chat bubble, pop-up, social feed, review widget and tracking pixel adds code the phone has to download and run. Individually they're small. Together they add up, and some load more code from other servers.</p>
<p><strong>The fix:</strong> audit what's on the site. If you can't say what a plugin does for your business, remove it. Embed a few reviews directly instead of loading a live widget.</p>

<h2>Reason 3: A heavy template</h2>
<p>Many off-the-shelf themes are built to do everything: sliders, animations, ten font weights, page builders. Your site only uses a fraction of that, but the visitor's phone downloads all of it.</p>
<p><strong>The fix:</strong> a simpler theme, or a site built for what you actually need. Hand-coded sites tend to be much lighter for this reason.</p>

<h2>Reason 4: Video backgrounds</h2>
<p>A full-screen video behind your headline looks great on a desktop and can be painful on a phone.</p>
<p><strong>The fix:</strong> show a still image on mobile, or compress the video heavily and keep it short.</p>

<h2>Reason 5: Slow or overloaded hosting</h2>
<p>Cheap shared hosting can make every page wait before it even starts loading.</p>
<p><strong>The fix:</strong> good hosting with a content delivery network (CDN), which serves your site from servers close to your visitors.</p>

<h2>Reason 6: Fonts</h2>
<p>Loading several custom fonts and weights can delay your text from appearing.</p>
<p><strong>The fix:</strong> stick to one or two fonts and only the weights you use.</p>

<h2>Why it matters beyond impatience</h2>
<p>Speed affects how Google sees your site too. Google measures real-world loading experience (its "Core Web Vitals") and uses page experience as one of many signals. A fast site won't rank on speed alone, but a slow one makes everything else harder.</p>

<h2>The quick checklist</h2>
<ul>
<li>Resize and compress every image. Use WebP where you can.</li>
<li>Lazy-load images below the fold.</li>
<li>Remove plugins and widgets you don't need.</li>
<li>Swap video backgrounds for images on mobile.</li>
<li>Use one or two fonts.</li>
<li>Host on a fast server with a CDN.</li>
</ul>

<h2>Or let us handle it</h2>
<p>Every FreeSite Company site is hand-coded, with compressed images and fast hosting, so it loads quickly on a phone from day one. The build is free, and you only pay $9 a month if you keep it.</p>
`,
  },
  {
    slug: "do-i-need-a-website-if-i-have-facebook-instagram",
    title: "Do I Need a Website If I Already Have Facebook or Instagram?",
    description:
      "Is a Facebook page or Instagram account enough for a small business? What social media does well, where it falls short, and why most businesses still need a website.",
    date: "2026-10-21",
    excerpt:
      "Social media is great for showing off your work. But you don't own it, Google barely sees it, and not every customer is on it. Here's how they work together.",
    body: `
<p>Plenty of small businesses run entirely on a Facebook page or an Instagram account, and it works, up to a point. Social media is a great tool. It's just not a replacement for a website. Here's an honest look at why.</p>

<h2>What social media does well</h2>
<ul>
<li><strong>Showing your work.</strong> Photos and short videos of real jobs, dishes or haircuts are perfect for Instagram.</li>
<li><strong>Staying in touch.</strong> Regulars see your updates, specials and news.</li>
<li><strong>It's free and fast.</strong> You can post from your phone in a minute.</li>
</ul>
<p>Keep doing all of that. The question is what happens when someone new is looking for a business like yours.</p>

<h2>Where social media falls short</h2>

<h3>1. Google doesn't show it like a website</h3>
<p>When someone searches "electrician near me" or "best brunch in Squamish", Google shows Business Profiles and websites. Social pages rarely rank for those searches, and a lot of what's on them isn't easily searchable at all.</p>

<h3>2. You don't own it</h3>
<p>Your page lives on someone else's platform, under their rules. Accounts get hacked, locked or suspended, and algorithm changes can cut how many people see your posts overnight. Your website and domain are yours.</p>

<h3>3. Not everyone is on it</h3>
<p>Some of your best potential customers don't have Facebook or Instagram, or won't log in to see your page. A website works for everyone with a browser.</p>

<h3>4. Key information gets buried</h3>
<p>Your prices, service area, hours and how to book are scattered across old posts. On a website, they're one tap away, every time.</p>

<h3>5. It looks less established</h3>
<p>Fair or not, many people see a business with only a Facebook page as smaller or riskier, especially for bigger jobs like renovations, or anything involving their home or health.</p>

<h2>How they work together</h2>
<p>The best setup is both:</p>
<ul>
<li><strong>Your website</strong> is home base: what you do, where, prices, reviews, and how to book or contact you.</li>
<li><strong>Your Google Business Profile</strong> gets you on the map and links to your website.</li>
<li><strong>Social media</strong> shows off your work and sends people to your website to book.</li>
</ul>
<p>Put your website link in your Instagram bio and on your Facebook page, and link your social accounts from your website. Each one makes the others stronger.</p>

<h2>"But a website is expensive"</h2>
<p>It doesn't have to be. A simple, fast site with the pages you actually need (see <a href="/blog/what-pages-does-a-small-business-website-need/">what pages a small business website needs</a>) is enough for most businesses. And it's one of the few marketing tools that keeps working while you sleep.</p>

<h2>Where we fit</h2>
<p>FreeSite Company builds small businesses a custom website for free. You see the finished site before you pay anything, and if you keep it, hosting and support is $9 a month. If you don't love it, you walk away and owe nothing.</p>
`,
  },
  {
    slug: "how-much-does-a-small-business-website-cost-canada",
    title: "How Much Does a Small Business Website Cost in Canada?",
    description:
      "What a small business website really costs in Canada in 2026: DIY builders, freelancers, agencies and the ongoing costs nobody mentions up front.",
    date: "2026-10-19",
    excerpt:
      "DIY builders, freelancers, agencies and free-build programs all price websites differently. Here's what you're actually paying for, and the ongoing costs nobody mentions up front.",
    body: `
<p>It's the first question every business owner asks, and the honest answer is "anywhere from $0 to $10,000+". That's not helpful on its own, so here's how the options actually break down, and what you should be paying attention to besides the sticker price.</p>

<h2>Option 1: Build it yourself (Wix, Squarespace, Shopify)</h2>
<p><strong>Typical cost:</strong> roughly $20–$50 a month for the plan, plus your time.</p>
<p>Website builders are a real option. You pick a template, drag in your text and photos, and you can have something online in a weekend. The catch is that the cheapest plans usually don't include the things a business needs, like a custom domain without the builder's branding, online booking or a store, so most businesses end up on a mid-tier plan.</p>
<p>The bigger cost is time. Getting a template to look good on a phone, writing your page titles for Google and compressing photos so the site loads quickly is a skill. If your weekends are worth something, factor that in.</p>

<h2>Option 2: Hire a freelancer</h2>
<p><strong>Typical cost:</strong> a few hundred to a few thousand dollars up front.</p>
<p>The range here is huge because "freelancer" covers everyone from a student installing a theme to a senior designer with fifteen years of experience. Ask to see live sites they've built (not just screenshots), and ask what happens after launch: who hosts it, who fixes it when it breaks, and what that costs.</p>

<h2>Option 3: Hire a web agency</h2>
<p><strong>Typical cost:</strong> $3,000–$10,000 or more up front, often plus a monthly retainer.</p>
<p>Agencies bring a team: a strategist, a designer, a developer, a project manager. For a large business with complex needs that's worth it. For a café, a contractor or a clinic, you're often paying for meetings and process you don't need.</p>

<h2>The costs nobody mentions up front</h2>
<ul>
<li><strong>Domain name:</strong> usually $15–$30 a year for a .com or .ca.</li>
<li><strong>Hosting:</strong> included with builders; separate with most freelancers and agencies.</li>
<li><strong>Email:</strong> a professional address (you@yourbusiness.ca) usually comes from Google Workspace or Microsoft 365 and is billed per person.</li>
<li><strong>Changes:</strong> new hours, a new menu, a new service. Find out if updates are included or billed hourly.</li>
<li><strong>Booking or payment tools:</strong> many charge their own monthly fee or a per-transaction fee.</li>
</ul>

<h2>What actually matters more than price</h2>
<p><strong>Do you own it?</strong> With most builders you can't take your site with you if you leave. With a custom site you should get the code, so you're never locked in.</p>
<p><strong>Is it fast on a phone?</strong> Most of your visitors are on their phone. A slow site loses people before they see your prices.</p>
<p><strong>Can people find you?</strong> Page titles, local business schema and a matching Google Business Profile are what get you into local search results. A pretty site nobody finds isn't doing its job.</p>

<h2>Where we fit</h2>
<p>At FreeSite Company I build small businesses a custom, hand-coded website for free, with two rounds of revisions. You see the finished site before you pay anything. If you love it, keeping it online with hosting and support is $9 a month. If you don't, you walk away and owe nothing. You own the code either way.</p>
`,
  },
  {
    slug: "wix-vs-squarespace-vs-custom-website",
    title: "Wix vs Squarespace vs a Custom Website: What Small Businesses Should Know",
    description:
      "An honest comparison of Wix, Squarespace and a custom-built website for small businesses: cost, speed, ownership, SEO and when each one makes sense.",
    date: "2026-10-19",
    excerpt:
      "Website builders are great for some businesses and a trap for others. An honest look at ownership, speed, SEO and what happens when you want to leave.",
    body: `
<p>I build custom websites for a living, so you'd expect me to tell you Wix and Squarespace are terrible. They aren't. They're good products, and for some businesses they're the right call. Here's an honest comparison so you can decide for yourself.</p>

<h2>When a website builder makes sense</h2>
<ul>
<li>You enjoy design and want to tinker with your own site.</li>
<li>You need something online this weekend and can live with a template look.</li>
<li>You're testing an idea and don't know yet if the business will stick around.</li>
</ul>
<p>If that's you, Squarespace tends to give you a more polished look out of the box, and Wix gives you more freedom to drag things around (which also makes it easier to break the mobile layout).</p>

<h2>Where builders fall short for a business</h2>
<h3>You don't own your site</h3>
<p>This is the big one. A Wix site can't be exported and moved to another host. Squarespace lets you export some content, but not your design. If prices go up, or you outgrow the platform, you're starting over. With a custom site you get the code, and any developer can host or change it.</p>
<h3>Speed</h3>
<p>Builders load a lot of code to support every possible feature, whether your site uses it or not. A hand-coded site only loads what it needs, which usually makes it noticeably faster on a phone. Speed matters because people leave slow sites, and Google uses page experience as one of its signals.</p>
<h3>Everyone's site looks a bit the same</h3>
<p>Templates are popular because they're good, which means a lot of businesses in your town are using the same ones. A custom design is built around your business, your photos and what your customers need to see first.</p>
<h3>The monthly bill never stops</h3>
<p>Builders charge every month, forever, and the plans that remove branding and add booking or ecommerce cost more. Over a few years that adds up to the price of a custom site.</p>

<h2>Side by side</h2>
<div class="table"><table>
<thead><tr><th></th><th>Wix / Squarespace</th><th>Custom website</th></tr></thead>
<tbody>
<tr><td>Up-front cost</td><td>$0 + your time</td><td>Usually $1,000s (or $0 with us)</td></tr>
<tr><td>Monthly</td><td>About $20–$50</td><td>Hosting, often less</td></tr>
<tr><td>Design</td><td>Template</td><td>Built for you</td></tr>
<tr><td>Speed</td><td>Okay</td><td>Fast, if built well</td></tr>
<tr><td>Ownership</td><td>Locked to the platform</td><td>You own the code</td></tr>
<tr><td>Who does the work</td><td>You</td><td>Your designer</td></tr>
</tbody></table></div>

<h2>The middle ground</h2>
<p>The usual reason people pick a builder is that a custom site costs thousands up front. That's the problem FreeSite Company exists to solve: I build you a custom site for free, you see it live before paying anything, and you keep it online for $9 a month only if you love it. You still own all the code.</p>
<p>Already on Wix or Squarespace? That's fine. I can rebuild your site from what you already have, and you can cancel the builder once the new one is live.</p>
`,
  },
  {
    slug: "local-seo-checklist-small-business-bc",
    title: "Local SEO Checklist for Small Businesses in BC",
    description:
      "A plain-English local SEO checklist for BC small businesses: Google Business Profile, reviews, your website, local pages and the mistakes that keep you off the map.",
    date: "2026-10-19",
    excerpt:
      "How to show up when someone nearby searches for what you do. A plain-English checklist covering your Google Business Profile, reviews and your website.",
    body: `
<p>When someone in Squamish, Kelowna or Victoria searches "plumber near me" or "best brunch", Google shows a map with three businesses on it, then the regular results. Getting into that map is called local SEO, and most of it is free. Here's the checklist I run through for every business I build a site for.</p>

<h2>1. Claim and complete your Google Business Profile</h2>
<ul>
<li>Claim your profile at <a href="https://business.google.com" rel="noopener" target="_blank">business.google.com</a> and verify it.</li>
<li>Pick the most specific <strong>primary category</strong> you can ("Mexican restaurant", not just "Restaurant"). Add secondary categories for other things you do.</li>
<li>Fill in everything: hours, holiday hours, services, service area, attributes, a description.</li>
<li>Add real photos of your work, your team and your space, and keep adding them.</li>
<li>Link to your website, and to a booking page if you have one.</li>
</ul>

<h2>2. Keep your name, address and phone identical everywhere</h2>
<p>Your business name, address and phone number should match exactly on your website, Google, Facebook, Instagram, Yelp and any directories. "Suite 4, 123 Main St" in one place and "123 Main Street #4" in another isn't fatal, but consistent details help Google trust that it's all the same business.</p>

<h2>3. Ask for reviews, every time</h2>
<p>Reviews are one of the strongest local ranking signals, and they're what people read before they call. Get your review link from your Google Business Profile, then send it by text or email right after a job goes well. Reply to every review, good or bad, briefly and politely. Never buy reviews or offer anything in exchange for them; it breaks Google's rules and can get your profile suspended.</p>

<h2>4. Make your website do its part</h2>
<ul>
<li><strong>Say where you are.</strong> Mention your town and the areas you serve in your page titles and on the page, in plain sentences.</li>
<li><strong>One page per main service.</strong> A contractor with separate pages for decks, fences and renovations will rank for each one better than a single "Services" page.</li>
<li><strong>Add local business schema.</strong> This is code that tells Google your business type, hours, address and phone in a format it reads directly.</li>
<li><strong>Be fast on a phone.</strong> Compress your photos and avoid heavy page builders.</li>
<li><strong>Make calling easy.</strong> A tap-to-call phone number in the top of every page.</li>
</ul>

<h2>5. Get mentioned locally</h2>
<p>Links and mentions from other local sites (your chamber of commerce, local news, event sponsorships, suppliers and partners) tell Google you're a real part of the community. One link from a respected local site is worth more than dozens from random directories.</p>

<h2>6. Mistakes that keep you off the map</h2>
<ul>
<li>Stuffing your town name into your business name on Google. It's against the guidelines.</li>
<li>Using a home address you don't want public instead of setting a service area.</li>
<li>A website with no text, just images. Google can't read your services out of a photo.</li>
<li>Out-of-date hours. Nothing loses a customer faster than showing up to a locked door.</li>
</ul>

<h2>Want this done for you?</h2>
<p>Every FreeSite Company build includes the website side of this checklist: local schema, page titles, a sitemap, fast loading and a site that lines up with your Google Business Profile. The build is free, and you only pay $9 a month if you keep it.</p>
`,
  },
];

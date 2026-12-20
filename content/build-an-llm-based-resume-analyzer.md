---
title: How to Build an LLM-Based Resume Analyzer
slug: build-an-llm-based-resume-analyzer
metaDescription: 'How to build an LLM-based resume analyzer that improves on old ATS systems, with an open-source solution you can run and adapt.'
publishedAt: '2025-05-22'
createdAt: '2025-04-30'
updatedAt: '2025-07-26'
summary: >-
  In this detailed guide, we talk about how LLMs can be used to automate hiring
  by a lot and be an major upgrade from the old ATS systems. We show how to
  build and present our own open source solution for people to work with.
authors:
  - name: Yash Sonawale
category: AI in Hiring Automation
image: >-
  https://blog-cdn.mercity.ai/blog/build-an-llm-based-resume-analyzer/681297bed12d873f1d757841_resume_analysis.jpg
jsonld:
  abstract: >-
    Mercity built an LLM resume screener, released it as open source
    (Mercity-AI/Resume-Analyzer) and put a prototype live to try. GPT-4.1 turns
    a job description into JSON lists of must-have requirements, good-to-have
    requirements and screening criteria; the reasoning model o4-mini then marks
    each requirement true or false against the resume, rates project gravity,
    ownership and transferability as high, medium or low, and returns a Yes or
    No with its reasons. In Mercity's test on one resume for a Machine Learning
    Intern role, a keyword ATS checker missed that 'deep learning with CNN'
    meets 'deep learning techniques', while the LLM analyzer explained its
    verdict.
  about:
    - name: Applicant tracking system
      sameAs: https://en.wikipedia.org/wiki/Applicant_tracking_system
    - name: Resume parsing
      sameAs: https://en.wikipedia.org/wiki/R%C3%A9sum%C3%A9_parsing
    - name: Large language model
      sameAs: https://en.wikipedia.org/wiki/Large_language_model
    - name: Reasoning model
      sameAs: https://en.wikipedia.org/wiki/Reasoning_model
    - name: Hiring automation
  keywords:
    - LLM resume screening
    - AI resume analyzer
    - open source resume analyzer
    - resume screening with GPT-4.1
    - o4-mini candidate evaluation
    - job description parsing with an LLM
    - must-have vs good-to-have requirements
    - ATS keyword matching problems
    - keyword stuffing in resumes
    - ATS vs LinkedIn AI vs LLM screening
    - automate candidate shortlisting
  citation:
    - name: Resume-Analyzer
      url: https://github.com/Mercity-AI/Resume-Analyzer
      type: code
  faq:
    - q: Why do applicant tracking systems miss strong candidates?
      a: >-
        A traditional ATS ranks resumes by exact keyword matches, so 'JS' may
        not count as 'JavaScript', multi-column templates can break its parser,
        and freelancers or candidates with career gaps rank lower because their
        history is not linear. Candidates also game it by stuffing keywords or
        hiding job-post text in white font, which raises scores without
        reflecting skill.
    - q: How does an LLM resume analyzer evaluate a candidate?
      a: >-
        In Mercity's resume analyzer, o4-mini reads the structured job
        description and the resume in one prompt split into three steps: a true
        or false check of every must-have, good-to-have and screening
        requirement; a qualitative review of inferred skills, project gravity,
        ownership and transferability, with the last three rated high, medium or
        low; and a final Yes or No with the reasoning.
    - q: Why use two LLMs to screen resumes instead of one?
      a: >-
        Mercity splits the work to use each model's strengths: GPT-4.1 breaks
        the job description into must-have requirements, good-to-have
        requirements and additional screening criteria as JSON, and o4-mini, a
        reasoning model, judges the candidate against that structure step by
        step. The o4-mini prompt is itself split into three parts, so each can
        be updated on its own when evaluation criteria change.
    - q: >-
        How does an LLM resume analyzer compare with an ATS and LinkedIn's AI?
      a: >-
        Mercity ran one resume and one Machine Learning Intern job description
        through all three. The traditional ATS checker marked 'deep learning
        techniques' as missing although the candidate listed 'deep learning with
        CNN'; LinkedIn's AI for recruiters matched skills worded differently but
        worked as a filter; the LLM analyzer gave a result per requirement,
        ratings, a summary and a reasoned recommendation.
    - q: Can an LLM resume analyzer run on open-source models?
      a: >-
        Yes. Mercity's prototype uses GPT-4.1 and o4-mini, but the same approach
        works with open-source LLMs such as LLaMA and Mistral. It can sit
        alongside an existing ATS and take resumes from it in batches or through
        APIs, adding a summary and recommendation for each candidate.
    - q: >-
        How can Mercity help with automating resume screening and hiring
        workflows?
      a: >-
        Mercity designs and builds custom AI systems for hiring that plug into
        the ATS a team already uses, starting with an evaluation built from the
        client's own roles and resumes so every change is measured against a
        baseline. It published this approach as the open-source Resume-Analyzer,
        has a lot of experience with LLM systems of this kind, and has helped
        many organizations automate their hiring workflows and taken these
        systems to production.
---

<div class="rich-text w-richtext"><p>Today, most hiring processes don't begin with a human. They start with an Applicant Tracking System (ATS). Every resume gets scanned, compared against the job description, and ranked automatically. Only a small number ever make it to a recruiter’s desk.</p><p>While this system may seem efficient, it is fundamentally flawed. Traditional ATS systems work more like rigid keyword-matching machines. They often miss strong candidates with nuanced profiles, while pushing forward weaker ones who simply optimize for the right keywords. As a result, companies lose out on top talent before a human ever gets involved.</p><p>Modern hiring needs more than speed and scale. It needs a human-like understanding of context, intent, and real candidate capabilities, not just matching words on a page.</p><blockquote>💡💡 We built the LLM Based Resume Processing tool for you! Fully Open Source, Check it out <a href="https://github.com/Mercity-AI/Resume-Analyzer"><strong>here</strong></a></blockquote><blockquote>📻📻 And the video here:</blockquote><div class="w-embed w-iframe"><div style="position: relative; padding-bottom: 56.25%; height: 0;"><iframe allowfullscreen="" frameborder="0" mozallowfullscreen="" src="https://www.loom.com/embed/3985f56862074443b058e705fc47590a?sid=a02fbd46-b4ee-43a2-bd85-a696ae6379c9" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;" webkitallowfullscreen=""></iframe></div></div><h2 id="what-are-ats-systems">What are ATS Systems?</h2><p>An <strong>Applicant Tracking System (ATS)</strong> stores, organizes, and manages job applications, acting as the first layer of candidate filtering. It streamlines the shortlisting process by performing the following key steps:</p><ul role="list"><li><strong>ATS Resume Parsing</strong></li></ul><p>The ATS breaks the resume into structured fields like name, contact info, work history, job titles, education, and skills. The goal is to convert the resume's content into a standardized, analyzable data format.</p><ul role="list"><li><strong>Keyword Matching</strong></li></ul><p>This is the most crucial step: matching the information against the job description.<br/>The system scans for specific keywords like job titles (e.g., “Backend Developer”), technical skills (e.g., “React,” “AWS”), certifications, and educational qualifications. It looks for exact word-to-word matches between what's on the resume and what's in the provided job post or criteria.</p><ul role="list"><li><strong>ATS Scoring and Ranking</strong></li></ul><p>Once keyword matching is done, the ATS ranks resumes based on how well they align with the job description. Resumes with more keyword matches, relevant experience, and qualifications rank higher. Some systems even display a match score (e.g., "85% match"), with higher scores pushing resumes up the rankings.</p><h2 id="challenges-of-using-ats-systems">Challenges of using ATS systems </h2><p>ATS systems do help recruitment by handling scale and automating processes, but their flaws often outweigh the benefits, sometimes even hindering the hiring process. Here are the biggest issues with relying on them.</p><h3 id="parsing-failures-and-rigid-profiling">Parsing failures and rigid profiling</h3><p>Conventional ATS systems rely heavily on structured parsing, which can break when resumes use non-standard formats like complex templates or multi-column layouts. This often leads to important details like job titles, skills, or education being misclassified or lost.</p><p>These systems also expect traditional, linear career paths. Freelancers, startup founders, or candidates with career gaps or short-term roles are often ranked lower, simply because their experience doesn’t fit neatly into the rigid structure.</p><p>A major flaw is the over-reliance on exact keyword matching. If a job description mentions "JavaScript" but a resume lists "JS," the system often fails to make the connection. It struggles with synonyms, abbreviations, and variations.</p><h3 id="candidates-gaming-the-system">Candidates gaming the system</h3><p>The overreliance on keyword prioritization has led candidates to optimize their resumes to trick the system. Many overload their "Skills" section with job description keywords, or hide entire blocks of text from the job post in white text to fool the parser.</p><p>Some candidates use variations of job titles, even if they don’t hold those exact roles. For example, a "Software Engineer" might list "Developer" or "Programmer" to cover more job posts.</p><p>This keyword stuffing inflates ATS scores but doesn’t reflect actual skills. As a result, time is wasted on resumes that look perfect to the system but fail to deliver upon closer inspection. The core issue is that ATS can’t tell the difference between genuine expertise and keyword repetition.</p><h3 id="lack-of-contextual-understanding">Lack of contextual understanding</h3><p>ATS operate at a surface level, missing context, depth, and transferability. A candidate who managed a complex project but did not use exact buzzwords, may get overlooked. Career shifts, cross-functional skills, and project-based achievements often remain invisible. They also fail to assess qualities like initiative, ownership, or real-world impact.</p><p>Without reasoning abilities, ATS misses the nuances that predict job performance. For instance, they can’t infer that managing a "cloud migration project" implies experience with AWS/Azure, or that building a "Restful API in Node" suggests proficiency with JavaScript.</p><p>Language Models (LLMs) analyze resumes in a way that mirrors human understanding. They grasp the relationships between a candidate's achievements, skills, and experience, going beyond surface-level keyword matches. </p><p>By understanding context and intent, LLMs can recognize a candidate’s true potential. This leads to fairer, accurate, and more reliable candidate assessments.</p><h2 id="how-to-build-an-llm-based-resume-analyser">How to build an LLM based Resume analyser</h2><p>Instead of relying on keyword matching like traditional ATS systems, a smarter system can be built using a combination of LLMs. These models don’t just scan for terms, they understand context, connect achievements, and assess the depth of a candidate’s experience, much like a human would. Any general-purpose LLM can be paired with a reasoning-focused model to make this possible. In this case, GPT-4.1 works alongside o4-mini. Together, they deliver a far more accurate and meaningful evaluation of candidate potential.</p><p>Lets break it down</p><figure class="w-richtext-align-center w-richtext-figure-type-image" style="max-width:1107pxpx"><div><img alt="" loading="lazy" src="https://blog-cdn.mercity.ai/blog/build-an-llm-based-resume-analyzer/681298661e0374406a836f21_AD_4nXdv_DuxwoChNQFvY1ikDayWbmLcKdpwzsON4Pgga9V7kJypGKDDreO0RSC9pBxf6NZvvyg4lYk8X3cqw5ETUrb0yf8taOviBTJ9uWAHFarWn1LHauVrY_mX8necExfVAjsv5K6JWg.jpg"/></div></figure><h3 id="job-description-analysis">Job Description Analysis </h3><p>The process starts with the recruiter providing the job description for the position. This job </p><p>description is then given to an LLM, in this case ‘gpt-4.1’, to analyse and break it down into three structured parts:</p><ul role="list"><li><strong>Must-Have Requirements</strong> </li></ul><p>These are<strong> ‘non-negotiable’ </strong>skills, qualifications, or experiences that a candidate must meet to be considered for the role.<br/>Example: 3+ years of backend development experience in Java.</p><ul role="list"><li><strong>Good-to-Have Requirements</strong></li></ul><p>These are additional skills or experiences that are<strong> ‘nice to have’</strong> and can strengthen a candidate's profile but are not mandatory.<br/>Example: Familiarity with AWS or Kubernetes.<br/><br/></p><ul role="list"><li><strong>Additional Screening Criteria</strong></li></ul><p>These are specific conditions or constraints that can filter candidates based on eligibility, availability, or work policies.<br/>Example: Only candidates available for immediate joining; no remote work option.<br/><br/></p><p>The following prompt was used with gpt-41 for achieving the desired output.</p><div class="w-embed"><div style="background-color: #2A2A2B;padding: 2.5%;">
<code>
<i>
<br/>
You are an experienced technical recruiter and job posting analyst. Your task is to extract a structured summary of candidate requirements from the job description These will be used to evaluate resumes later.<br/><br/>
Instructions:

Extract all Must-Have Requirements:<br/>
<br/>

-Technical Skills: Essential technical skills<br/>
-Experience: Minimum years and type of relevant experience<br/>
-Qualifications: Mandatory degrees or certifications<br/>
-Core Responsibilities: Key duties that are non-negotiable<br/>
<br/>
<br/>

-Extract all Good-to-Have Requirements:<br/>
<br/>

-Additional Skills: Preferred technical skills<br/>
-Extra Qualifications: Bonus education or certifications<br/>
-Bonus Experience: Extra experience that could add value<br/>
<br/>
<br/>

Extract any Additional Screening Criteria:<br/>
<br/>

-Filtering statements that affect eligibility<br/>
-Work policy conditions<br/>
-Availability constraints<br/>
-Discriminatory or biased phrasing<br/>
-Anything else that significantly affects who should or shouldn't apply<br/>
</i>
</code>
</div></div><p>This core prompt, along with telling the model to output in the shown below JSON schema creates our prompt.</p><p>The output is returned in JSON format with four sections: <em>original_job_description</em>, <em>must_have_requirements</em>, <em>good_to_have_requirements</em>, and <em>additional_screening_criteria</em>. Each section contains structured arrays extracted from the job description.</p><figure class="w-richtext-align-center w-richtext-figure-type-image" style="max-width:960pxpx"><div><img alt="" loading="lazy" src="https://blog-cdn.mercity.ai/blog/build-an-llm-based-resume-analyzer/68129330f96853508dbe169d_AD_4nXfBTsCY_XCeXaJx64SVB-jGwQLfVZzpWMBovEZ5OwMfV4yA12iL4IpFGXapuYivT21Mu3IIdKaDXpInk_PEWDnXlGantqg-DiV7lmT9mOe1r_F9jyRLsgammHDKtXRdaqqpG6rY.jpg"/></div></figure><p>The JSON output is structured, making it easier to process in the next steps. It helps the second LLM model better understand the job description compared to the original text format.</p><p>The whole process is split into two parts to make the most of each model’s strengths. GPT-4.1 focuses on the job description, breaking it down to clearly understand what the role needs. Then, o4-mini evaluates the candidate, using its reasoning to assess the fit and explain <em>why</em>. </p><h3 id="resume-analysis">Resume Analysis</h3><figure class="w-richtext-align-center w-richtext-figure-type-image" style="max-width:1600px"><div><img alt="" loading="lazy" src="https://blog-cdn.mercity.ai/blog/build-an-llm-based-resume-analyzer/68129899c647b112762441ef_AD_4nXdXswwwyBeNgv_WmFegt_f0eqQ9jOu6TBT6E4hCggg0Y1DXyEMpnUnwN3xaPQNHg2WoRDX6zrEyTc3Jl7nGj28bYc0BkCKSrj-89LIkZ40MDJUSxqrENAdI5jIX9F2xK8eq4-e9.jpg"/></div></figure><p> This stage uses ‘o4-mini’, a reasoning model that excels at step-by-step thinking, making it ideal for multi-stage evaluation tasks. The LLM takes the output from the job description analyzer and the candidate's resumes as input, and assesses each candidate's fit against the job description.</p><p>To achieve this, a single prompt is broken into three distinct parts: <strong>quantitative evaluation, qualitative assessment, </strong>and <strong>final recommendation</strong>. This modular breakdown serves two purposes.</p><p>First, it aligns with how reasoning models work best, one step at a time, ensuring more accurate and consistent results. Second, it gives us greater control. If evaluation criteria change, each section can be updated independently without reworking the entire system. This structure keeps the logic clean, flexible, and easy to evolve as hiring needs grow.</p><h4 id="quantitative-check">Quantitative Check</h4><p>The first step is a quantitative evaluation of the candidate’s resume. This focuses on the non-negotiable, hard requirements of the job. For example, if the role needs 3+ years of Python and the candidate has only worked with Java, they miss a core requirement. This ensures we filter out mismatches early. It’s a strict check, not based on potential, but on clear criteria that must be met. This also allows the system to later focus on deeper insights and harder-to-measure qualities, such as softer skills. </p><p>Below is the prompt we use for Step 1.</p><div class="w-embed"><div style="background-color: #2A2A2B;padding: 2.5%;">
<code>
<i>
You are a recruiter evaluating a candidate's resume against a given job description (JD). Based on the JD, evaluate whether the candidate meets the necessary requirements.<br/><br/>
Step 1: Quantitative Check<br/>
Perform a Boolean (true/false) check for each requirement based on the candidate's resume:<br/><br/>

-For each skill listed in must_have_requirements and good_to_have_requirements, determine if the candidate possesses it. Return true or false for each.<br/>
-For each core_responsibility, determine if the candidate has demonstrated it in their past work. Return true or false.<br/>
-For each additional_screening_criteria, return a boolean value indicating whether the candidate meets the condition (e.g., full-time, onsite position, work authorization, etc.).<br/>
</i>
</code>
</div></div><p>Remember the JSON output from the Job Description Analyzer? In this step, o4-mini analyzes the candidate’s resume and checks each requirement from that output, providing a simple boolean <em>(true/false)</em> response for each one. </p><p>It looks something like this:</p><figure class="w-richtext-align-center w-richtext-figure-type-image" style="max-width:717pxpx"><div><img alt="" loading="lazy" src="https://blog-cdn.mercity.ai/blog/build-an-llm-based-resume-analyzer/6812933116430104c5aaaddf_AD_4nXeB6f5r-PbQ8xP4kQmb4gw4Dn7d4yWc4IfXl7bGZo7ntiJw9HERoHEaGvD9YUeHxGR0xBt2w0LW7HAkBtGSwGQSSbwt3drm6Cn3uaGqgjgAxWJKSaWlg2ARoNSyGX_OKdZBqGwOrw.jpg"/></div></figure><p>This example shows the boolean evaluation for <em>must_have_requirements</em>. Similar true/false responses are also generated for <em>good_to_have_requirements</em> and <em>additional_screening_criteria</em>.</p><h4 id="qualitative-check">Qualitative Check </h4><p>The next step is the qualitative analysis of the candidate’s resume. This is where human-like understanding and holistic evaluation come in. We’re testing the candidate's inferred skills, the real-world impact of their projects, their level of ownership and initiative, and how transferable their experience is to the role. <em>Here, we are reading between the lines to understand soft skills, the practical impact of their work, and to extract abilities that aren’t just explicitly mentioned but can be inferred from their experience. </em></p><p>This is where the real magic of the LLM happens, because it mirrors human evaluation, helping us judge the true potential and fit of a candidate. </p><p>This is the part of the prompt that achieves the qualitative analysis in Step 2</p><div class="w-embed"><div style="background-color: #2A2A2B;padding: 2.5%;">
<code>
<i>

Step 2: Qualitative Assessment<br/>
Now, switch to a recruiter-style qualitative assessment. Use your intuition like a human — go beyond what's explicitly stated. Read between the lines, infer intent, and use contextual clues from the resume and the JD to judge fit. Reference the results from Step 1 as part of your reasoning.<br/><br/>
Assess the following:<br/>
<br/>
-Inferred Skills: What skills can you infer from the candidate's projects or roles?<br/>
-Project Gravity: Were the projects academic or real-world, high-impact, production-ready, etc.?<br/>
-Ownership and Initiative: Did the candidate lead the work? Show initiative? Or just follow directions?<br/>
-Transferability to Role: How well would their experience transfer to this particular role? Will they onboard quickly?<br/>
-Bonus Experience &amp; Extra Qualifications: If the JD lists any bonus criteria (e.g., fintech, B2B SaaS), consider that a positive signal even if not part of Step 1.<br/>
-Recruiter Style Summary: Provide a recruiter style summary of the full profile of the candidate, consider the results of both the quantitative and qualitative assessment.<br/>
</i>
</code>
</div></div><p>Here, the result is again a JSON object, which includes the inferred skills from the candidate’s projects, the <strong>project gravity </strong>(assessing the quality, difficulty, and real-world impact of their work), the<strong> level of ownership and leadership</strong> initiative shown, and a direct evaluation of <strong>transferability</strong> that is, how well the candidate’s skills and experience fit the requirements of the role</p><figure class="w-richtext-align-center w-richtext-figure-type-image" style="max-width:742pxpx"><div><img alt="" loading="lazy" src="https://blog-cdn.mercity.ai/blog/build-an-llm-based-resume-analyzer/68129331edf6bd05963f1f27_AD_4nXeInAYODussmCBSEaIFIisTlGugQVTf5OC68lPhP4PaaCQTYpyF02qoDOLPHir2BPNLafvhP6zbJ04zjtwSMOvH2LxsPN8o654Rry00yrHP5aVCctJmGPkCpr-GCeT-X8aWUqVgIw.jpg"/></div></figure><p>This kind of human-like qualitative assessment is impossible with a traditional ATS system. Our method goes beyond basic keyword matching by considering all the important factors that truly affect a candidate’s quality. An ATS would never be able to assess project gravity, real-world impact, or skill transferability. </p><p>It would treat a Python project on a simple IRIS dataset the same as a complex Django backend system,  giving them equal weight even though the difficulty and relevance are completely different. By automating these deeper qualitative checks, our system delivers much higher-quality results.</p><h3 id="final-recommendation">Final Recommendation</h3><p>This is the third and final step, where we consider both qualitative and quantitative factors to give a clear recommendation on whether the candidate should move forward. The output is a simple "<strong>Yes</strong>" or "<strong>No</strong>" based on a well-rounded evaluation. <br><br>Along with the final recommendation, it also provides the factors and reasoning behind the decision. The following prompt is used for Step 3  </br></br></p><div class="w-embed"><div style="background-color: #2A2A2B;padding: 2.5%;">
<code>
<i>

## Step 3: Final Recommendation <br/>
After both steps, make a final call. Output "Yes" or "No" and summarize your reasoning concisely.

</i>
</code>
</div></div><p>Here’s an example of the expected JSON output for this step:</p><figure class="w-richtext-align-center w-richtext-figure-type-image" style="max-width:737pxpx"><div><img alt="" loading="lazy" src="https://blog-cdn.mercity.ai/blog/build-an-llm-based-resume-analyzer/681293319588ff5a384ecab8_AD_4nXfsSrk6eJX0Pbi4ek7osdKTBaz8JnHRGaxoAhvRohv6pnm09I_fP4Qm6-P8gg9b38wCc4isC7KwFdS6CmHySLi22VR5g10RaQirVJJRP_ZI_hhNpN2t0ydlxOfV-4Ly2q0bN2nmkg.jpg"/></div></figure><h2 id="traditional-ats-vs-linkedin-vs-llm-based-resume-analyser">Traditional ATS vs LinkedIn vs LLM-based Resume Analyser </h2><p>To truly understand the difference, we ran a simple test. We supplied the same resume and job description to a traditional ATS checker, LinkedIn's new AI feature for recruiters, and the proposed LLM-based Resume Analyzer.</p><p>The goal is to compare how each system interprets the resume, what kind of evaluation it provides, and how accurate or useful the results are for real hiring decisions.</p><p>Given below is the job description we posted on LinkedIn for a Machine Learning Intern role at Mercity. The resume shown was one of the top candidates we received.</p><figure class="w-richtext-align-center w-richtext-figure-type-image" style="max-width:1600pxpx"><div><img alt="" loading="lazy" src="https://blog-cdn.mercity.ai/blog/build-an-llm-based-resume-analyzer/6812933199c937d7425c7fc5_AD_4nXeqaZ-TtR-5UOcltqiBityJ75MrBkZDr2fhHQEr8TRJBCG9pkSoOq8kGSi7yI9EU2co2xTb5CbS0h57p7yfx7Bzrk5Mju9ahLErAOjizeL-KLMlb4WKdcZ6lUmejJBTVml8YVb2VQ.jpg"/></div></figure><h3 id="traditional-ats-system">Traditional ATS system</h3><p>Let's first try the traditional ATS system and see how it evaluates the candidate</p><figure class="w-richtext-align-center w-richtext-figure-type-image" style="max-width:1194pxpx"><div><img alt="" loading="lazy" src="https://blog-cdn.mercity.ai/blog/build-an-llm-based-resume-analyzer/681293306ca3c9c89bbf1645_AD_4nXcyhFjrSU6-oDFksKqKDTOL8b4FxIpI4Vx9uWfUPh-PNJL_5vOL0HoVHfUz1lXyzPDnBvNSKf5RB4DStdZY9Ra0teMNPgUzFBeNp1wSeNrxPQ2jcAJRUh9-3IDhcTkX7xG5gLmB.jpg"/></div></figure><p>The system focuses only on matching exact keywords from the job description, while completely ignoring the candidate’s actual achievements, internships, projects, and certifications. In this case, the candidate clearly mentioned "deep learning with CNN," yet the ATS marked them as not meeting the "deep learning techniques" keyword, a minor wording difference leading to a major evaluation failure. </p><p>Such rigid matching is counterproductive. Strong candidates are scored low simply because they didn’t optimize for exact keywords. This kind of outdated evaluation hurts both the recruiters and the applicants</p><h3 id="linkedin">LinkedIn </h3><p>The new LinkedIn AI feature for job postings does a slightly better job</p><figure class="w-richtext-align-center w-richtext-figure-type-image" style="max-width:1600pxpx"><div><img alt="" loading="lazy" src="https://blog-cdn.mercity.ai/blog/build-an-llm-based-resume-analyzer/68129347a4d0bef5dbc07695_AD_4nXcFD4j6N_P3xWmbJTMhf0Rcn6mONqI9qEArCOYKOyumgM9U89nxgalZ1bpiLC-ys5gT1rxzNGk0hBFXIfEL15zZrxnxJNPqglmalA26cTqrx1HmEVKvlI_JDa2O4H_SzxktwXZ6sA.jpg"/></div></figure><p>This system does the basic job of parsing resumes and identifying criteria that are met. It can even go a step further by recognizing skills that aren’t explicitly worded the same way, such as mapping academic internships to the ability to read AI papers. However, it doesn't go beyond that. It's essentially a smarter version of keyword matching, sufficient for rejecting clear mismatches, but far from what’s needed for true selection decisions. </p><p>This is useful for shortlisting resumes but doesn't offer any real evaluation. Recruiters still have to dive deeper into the resume to fully understand the candidate. Simply put, it’s more of a filtering tool than a true recruiting assistant.</p><h3 id="llm-based-resume-analyser">LLM based Resume Analyser</h3><p>The LLM based Resume Analyser, goes leaps and bounds above these simplistic evaluation methods.</p><figure class="w-richtext-align-center w-richtext-figure-type-image" style="max-width:437pxpx"><div><img alt="" loading="lazy" src="https://blog-cdn.mercity.ai/blog/build-an-llm-based-resume-analyzer/68129330e967db1d134df38b_AD_4nXcdgr7rbgCuTe6N5mz7vQxO0-1qXs6J2x3eKe_lVdjpc9djsjr3rS8YJfXszMsvVASbu7E7orbqyyLVGrqScCszV6FzE4OChGYmFhetJeoaUb8s4NdaJL7lJiAkSBubHqONqI0J.jpg"/></div></figure><p>The system first evaluates the must-have skills (technical skills and core responsibilities), the good-to-have skills, and the screening criteria, providing a detailed analysis of which ones are met and which ones are not. This gives a quantitative view of how well the candidate aligns with the hard requirements of the job. </p><figure class="w-richtext-align-center w-richtext-figure-type-image" style="max-width:375pxpx"><div><img alt="" loading="lazy" src="https://blog-cdn.mercity.ai/blog/build-an-llm-based-resume-analyzer/681293307a40f6357567033e_AD_4nXdgmMuUtsDHLUBKRk8lCAfyurWjiGTDhmkF30-n5wLk2eNewzQs5mSQMgvpCWx6qTTzkgR6fmWgJp8OhxzHx_mcbcBT5GiC8tAMqhmFonkyyBvzOMru2nfrgvIj3gMsU_XDPu4mNQ.jpg"/></div></figure><p>Next, the qualitative assessment begins. It evaluates the difficulty of the candidate's projects, their leadership and ownership, and assesses overall fit based on these factors. Each of these three qualitative aspects is rated as high, medium, or low. Following this, a short summary of the candidate's profile is provided, highlighting their strengths and weaknesses.</p><p>Finally, a recommendation is made based on both the quantitative and qualitative evaluations, along with a clear explanation for the decision.</p><p>Candidates benefit because the system is fair, it understands the context behind their experience. With this level of detailed analysis, hiring teams don’t need to dig deep into every resume. The AI provides clear insights that make shortlisting quicker, and more accurate, saving time while ensuring no strong candidate is overlooked.</p><h2 id="why-choose-an-llm-powered-resume-screening">Why choose an LLM-Powered Resume Screening?</h2><p>Instead of vague scores, the system provides clear <strong>Yes/No</strong> recommendations backed by logical reasoning. It saves time on manual screening and quickly generates a shortlist of the most promising candidates. Strong candidates who may have been overlooked due to poor resume writing now surface automatically, improving the quality of the talent pool.</p><p>The system integrates smoothly with your existing ATS, adding a deeper, more human-like evaluation layer that assesses real-world skills and role fit. Resumes can be processed directly from the ATS in batches or integrated via simple APIs with minimal technical effort.</p><p>Before even opening a resume, you’ll have a concise, ready summary of each candidate’s strengths and potential. This enables faster shortlisting, fewer hiring mistakes, and ensures that better candidates make it to the interview stage, all without disrupting your current systems.</p><h2 id="try-out-our-llm-based-resume-analyzer">Try Out Our LLM-Based Resume Analyzer</h2><p>We built a quick prototype using the same approach explained above, and it’s live for you to try out.<br>While the article shows how to build one using GPT models, the same idea works just as well with any open-sourced LLM like LLaMa, Mistral, etc.</br></p><p>This demo video walks you through how to use the prototype, and you’ll see for yourself how it goes beyond keyword matching to evaluate real candidate-role fit.<br><br>Check it out and see it in action. <br/></br></br></p><div class="w-embed w-iframe"><div style="position: relative; padding-bottom: 56.25%; height: 0;"><iframe allowfullscreen="" frameborder="0" mozallowfullscreen="" src="https://www.loom.com/embed/3985f56862074443b058e705fc47590a?sid=a02fbd46-b4ee-43a2-bd85-a696ae6379c9" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;" webkitallowfullscreen=""></iframe></div></div><h2 id="want-to-simplify-hiring-at-your-organisation">Want to Simplify Hiring at Your Organisation?</h2><p>If you're looking to streamline your hiring process, we can help you harness the power of AI to automate tasks tailored to your specific needs. We've already helped numerous organizations save time, reduce effort, and cut costs by automating their entire hiring workflow.</p><p>Contact us today, and let's transform your recruitment process.</p></div>

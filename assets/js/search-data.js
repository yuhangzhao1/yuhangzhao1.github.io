// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-projects",
          title: "Projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "Course materials, schedules, and resources for classes taught.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-recruitment",
          title: "Recruitment",
          description: "Recruitment information.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/recruitment/";
          },
        },{id: "nav-madability-lab",
          title: "MadAbility Lab",
          description: "members of the lab or group",
          section: "Navigation",
          handler: () => {
            window.location.href = "/people/";
          },
        },{id: "post-a-post-with-plotly-js",
        
          title: "a post with plotly.js",
        
        description: "this is what included plotly.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/plotly/";
          
        },
      },{id: "post-a-post-with-image-galleries",
        
          title: "a post with image galleries",
        
        description: "this is what included image galleries could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/photo-gallery/";
          
        },
      },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-a-post-with-tabs",
        
          title: "a post with tabs",
        
        description: "this is what included tabs in a post could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/tabs/";
          
        },
      },{id: "post-a-post-with-typograms",
        
          title: "a post with typograms",
        
        description: "this is what included typograms code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/typograms/";
          
        },
      },{id: "post-a-post-that-can-be-cited",
        
          title: "a post that can be cited",
        
        description: "this is what a post that can be cited looks like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/post-citation/";
          
        },
      },{id: "post-a-post-with-pseudo-code",
        
          title: "a post with pseudo code",
        
        description: "this is what included pseudo code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/pseudocode/";
          
        },
      },{id: "post-a-post-with-code-diff",
        
          title: "a post with code diff",
        
        description: "this is how you can display code diffs",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/code-diff/";
          
        },
      },{id: "post-a-post-with-advanced-image-components",
        
          title: "a post with advanced image components",
        
        description: "this is what advanced image components could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/advanced-images/";
          
        },
      },{id: "post-a-post-with-vega-lite",
        
          title: "a post with vega lite",
        
        description: "this is what included vega lite code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/vega-lite/";
          
        },
      },{id: "post-a-post-with-geojson",
        
          title: "a post with geojson",
        
        description: "this is what included geojson code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/geojson-map/";
          
        },
      },{id: "post-a-post-with-echarts",
        
          title: "a post with echarts",
        
        description: "this is what included echarts code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/echarts/";
          
        },
      },{id: "post-a-post-with-chart-js",
        
          title: "a post with chart.js",
        
        description: "this is what included chart.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/chartjs/";
          
        },
      },{id: "post-a-post-with-tikzjax",
        
          title: "a post with TikZJax",
        
        description: "this is what included TikZ code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tikzjax/";
          
        },
      },{id: "post-a-post-with-bibliography",
        
          title: "a post with bibliography",
        
        description: "an example of a blog post with bibliography",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/post-bibliography/";
          
        },
      },{id: "post-a-post-with-jupyter-notebook",
        
          title: "a post with jupyter notebook",
        
        description: "an example of a blog post with jupyter notebook",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/jupyter-notebook/";
          
        },
      },{id: "post-a-post-with-custom-blockquotes",
        
          title: "a post with custom blockquotes",
        
        description: "an example of a blog post with custom blockquotes",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/custom-blockquotes/";
          
        },
      },{id: "post-a-post-with-table-of-contents-on-a-sidebar",
        
          title: "a post with table of contents on a sidebar",
        
        description: "an example of a blog post with table of contents on a sidebar",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/sidebar-table-of-contents/";
          
        },
      },{id: "post-a-post-with-audios",
        
          title: "a post with audios",
        
        description: "this is what included audios could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/audios/";
          
        },
      },{id: "post-a-post-with-videos",
        
          title: "a post with videos",
        
        description: "this is what included videos could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/videos/";
          
        },
      },{id: "post-displaying-beautiful-tables-with-bootstrap-tables",
        
          title: "displaying beautiful tables with Bootstrap Tables",
        
        description: "an example of how to use Bootstrap Tables",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tables/";
          
        },
      },{id: "post-a-post-with-table-of-contents",
        
          title: "a post with table of contents",
        
        description: "an example of a blog post with table of contents",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/table-of-contents/";
          
        },
      },{id: "post-a-post-with-giscus-comments",
        
          title: "a post with giscus comments",
        
        description: "an example of a blog post with giscus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/giscus-comments/";
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "post-a-post-with-redirect",
        
          title: "a post with redirect",
        
        description: "you can also redirect to assets like pdf",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/assets/pdf/example_pdf.pdf";
          
        },
      },{id: "post-a-post-with-diagrams",
        
          title: "a post with diagrams",
        
        description: "an example of a blog post with diagrams",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/diagrams/";
          
        },
      },{id: "post-a-distill-style-blog-post",
        
          title: "a distill-style blog post",
        
        description: "an example of a distill-style blog post and main elements",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/distill/";
          
        },
      },{id: "post-a-post-with-twitter",
        
          title: "a post with twitter",
        
        description: "an example of a blog post with twitter",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/twitter/";
          
        },
      },{id: "post-a-post-with-disqus-comments",
        
          title: "a post with disqus comments",
        
        description: "an example of a blog post with disqus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/disqus-comments/";
          
        },
      },{id: "post-a-post-with-math",
        
          title: "a post with math",
        
        description: "an example of a blog post with some math",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/math/";
          
        },
      },{id: "post-a-post-with-code",
        
          title: "a post with code",
        
        description: "an example of a blog post with some code",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/code/";
          
        },
      },{id: "post-a-post-with-images",
        
          title: "a post with images",
        
        description: "this is what included images could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/images/";
          
        },
      },{id: "post-a-post-with-formatting-and-links",
        
          title: "a post with formatting and links",
        
        description: "march &amp; april, looking forward to summer",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/formatting-and-links/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-my-research-collaborated-with-prof-yaxing-yao-on-social-vr-inclusion-and-safety-for-people-with-disabilities-is-funded-by-nsf",
          title: 'My research, collaborated with Prof. Yaxing Yao, on social VR inclusion and safety...',
          description: "",
          section: "News",},{id: "news-kassie-povinelli-s-work-on-voice-changers-in-social-vr-for-transgender-users-is-accepted-to-ieee-vr-2024",
          title: 'Kassie Povinelli’s work on voice changers in social VR for transgender users is...',
          description: "",
          section: "News",},{id: "news-my-students-kexin-zhang-and-ruijia-chen-s-research-on-exploring-the-design-space-of-ar-head-mounted-displays-for-first-responders-accepted-to-chi-2024",
          title: 'My students Kexin Zhang and Ruijia Chen’s research on exploring the design space...',
          description: "",
          section: "News",},{id: "news-my-students-ru-wang-and-daniel-killough-have-their-work-on-gazeprompt-a-gaze-aware-reading-system-for-low-vision-users-accepted-to-chi-2024",
          title: 'My Students Ru Wang and Daniel Killough have their work on GazePrompt—a gaze-aware...',
          description: "",
          section: "News",},{id: "news-we-received-an-nih-smart-connected-health-r01-award-to-work-on-scene-aware-ar-systems-to-support-people-with-low-vision-in-activities-of-daily-living-the-project-is-in-collaboration-with-prof-yapeng-tian-from-the-university-of-texas-at-dallas-prof-jon-e-froehlich-from-the-university-of-washington-and-dr-sanbrita-mondal-from-the-department-of-ophthalmology-and-vision-science-at-the-university-of-wisconsin-madison",
          title: 'We received an NIH Smart Connected Health (R01) award to work on scene-aware...',
          description: "",
          section: "News",},{id: "news-our-paper-cookar-received-the-belonging-amp-amp-inclusion-best-paper-award-at-uist-2024",
          title: 'Our paper CookAR received the Belonging &amp;amp;amp; Inclusion Best Paper Award at UIST...',
          description: "",
          section: "News",},{id: "news-invited-to-give-a-talk-on-ai-assisted-vision-context-aware-systems-to-empower-people-with-low-vision-at-the-cs-seminar-at-the-university-of-rochester",
          title: 'Invited to give a talk on AI-assisted Vision: Context-Aware Systems to Empower People...',
          description: "",
          section: "News",},{id: "news-we-will-be-hosting-the-first-ai-assisted-vision-mini-workshop-to-discuss-the-opportunities-challenges-and-collaborations-on-suitable-ai-powered-assistive-technology-for-the-blind-and-low-vision-communities",
          title: 'We will be hosting the first AI-assisted Vision Mini-Workshop to discuss the opportunities,...',
          description: "",
          section: "News",},{id: "news-glad-to-receive-the-grant-accelerator-program-gap-award-from-the-mcpherson-eye-research-institute-to-work-on-intent-aware-visual-augmentation-systems-for-people-with-low-vision",
          title: 'Glad to receive the Grant Accelerator Program (GAP) Award from the McPherson Eye...',
          description: "",
          section: "News",},{id: "news-our-lab-has-three-papers-accepted-to-chi-2025-congratulations-to-my-students-ruijia-chen-who-worked-on-visimark-an-ar-sysetm-that-augments-landmarks-for-low-vision-people-in-indoor-navigation-kexin-zhang-who-worked-on-creating-inclusive-avatar-design-guidelines-for-people-with-disabilities-and-kassie-povinelli-and-hazel-zhu-who-worked-on-understanding-the-goal-exploration-process-in-gender-affirming-voice-training",
          title: 'Our lab has three papers accepted to CHI 2025! Congratulations to my students...',
          description: "",
          section: "News",},{id: "news-received-best-paper-honorable-mention-at-chi-2025-on-our-paper-beyond-the-industry-standard-focusing-gender-affirming-voice-training-technologies-on-individualized-goal-exploration",
          title: 'Received Best Paper Honorable Mention at CHI 2025 on our paper Beyond the...',
          description: "",
          section: "News",},{id: "news-two-papers-accepted-to-uist-2025-vrsight-by-daniel-killough-and-aroma-by-zheng-ning-from-notre-dame-congratulations",
          title: 'Two papers accepted to UIST 2025: VRSight by Daniel Killough, and AROMA by...',
          description: "",
          section: "News",},{id: "news-four-papers-accepted-to-assets-2025-congratulations-to-hazel-zhu-who-have-two-papers-on-making-videos-accessible-to-viewers-with-adhd-and-ru-wang-who-also-have-two-papers-one-on-characterizing-low-vision-people-s-intents-via-gaze-behaviors-and-one-on-understanding-ocd-individuals-real-world-experiences",
          title: 'Four papers accepted to ASSETS 2025. Congratulations to Hazel Zhu who have two...',
          description: "",
          section: "News",},{id: "news-we-open-sourced-vrsight-a-ai-driven-pipeline-that-makes-any-vr-scenes-accessible-to-blind-users-through-a-posthoc-proxy-as-well-as-discovr-a-dataset-of-vr-objects-that-includes-30-object-classes-across-6-categories-kudos-to-daniel-killough-who-leads-this-effort",
          title: 'We open sourced VRSight, a AI-driven pipeline that makes any VR scenes accessible...',
          description: "",
          section: "News",},{id: "news-invited-talk-on-context-aware-systems-to-empower-people-with-disabilities-at-the-cs-seminar-at-the-johns-hopkins-university",
          title: 'Invited talk on Context-Aware Systems to Empower People with Disabilities at the CS...',
          description: "",
          section: "News",},{id: "news-three-papers-accepted-to-chi-2026",
          title: 'Three papers accepted to CHI 2026!',
          description: "",
          section: "News",},{id: "news-we-have-successfully-organized-the-second-ai-assisted-vision-annual-workshop-with-more-than-50-community-members-including-blind-and-low-vision-users-vision-rehabilitation-professionals-and-accessibility-and-ai-researchers-to-discuss-the-opportunities-challenges-and-future-of-ai-and-xr-for-accessibility",
          title: 'We have successfully organized the second AI-assisted Vision Annual Workshop with more than...',
          description: "",
          section: "News",},{id: "news-our-ecogaze-paper-led-by-prof-yapeng-tian-received-the-best-paper-award-from-the-gaze-workshop-at-cvpr-2026",
          title: 'Our EcoGaze paper, led by Prof. Yapeng Tian, received the Best Paper Award...',
          description: "",
          section: "News",},{id: "news-four-papers-accepted-to-assets-2026",
          title: 'Four papers accepted to ASSETS 2026!',
          description: "",
          section: "News",},{id: "news-two-uist-demos-and-one-assets-poster-got-accepted",
          title: 'Two UIST demos and one ASSETS poster got accepted!',
          description: "",
          section: "News",},{id: "news-two-papers-received-best-paper-honorable-mention-at-assets-2026-characterizing-video-learning-experiences-for-individuals-with-adhd-led-by-my-student-hazel-zhu-and-exploring-the-harm-experienced-by-people-with-disabilities-in-social-virtual-reality-collaborated-with-prof-yaxing-yao",
          title: 'Two papers received Best Paper Honorable Mention at ASSETS 2026: Characterizing Video Learning...',
          description: "",
          section: "News",},{id: "news-our-work-on-characterizing-video-learning-experience-for-learners-with-adhd-received-the-best-student-paper-award-at-assets-2026-congratulations-to-hazel-zhu-who-led-the-project",
          title: 'Our work on characterizing video learning experience for learners with ADHD received the...',
          description: "",
          section: "News",},{id: "news-congratulations-to-ruijia-chen-who-received-the-2026-kenzi-valentyn-award",
          title: 'Congratulations to Ruijia Chen who received the 2026 Kenzi Valentyn Award!',
          description: "",
          section: "News",},{id: "people-ru-wang",
          title: 'Ru Wang',
          description: "ru.wang [at] wisc.edu",
          section: "People",handler: () => {
              window.location.href = "/people/1_people/";
            },},{id: "people-kassie-povinelli",
          title: 'Kassie Povinelli',
          description: "kassie.povinelli [at] wisc.edu",
          section: "People",handler: () => {
              window.location.href = "/people/2_people/";
            },},{id: "people-yuheng-wu",
          title: 'Yuheng Wu',
          description: "yuheng.wu [at] wisc.edu",
          section: "People",handler: () => {
              window.location.href = "/people/3_people/";
            },},{id: "people-kexin-zhang",
          title: 'Kexin Zhang',
          description: "kzhang284 [at] wisc.edu",
          section: "People",handler: () => {
              window.location.href = "/people/4_people/";
            },},{id: "people-daniel-killough",
          title: 'Daniel Killough',
          description: "dkillough [at] wisc.edu",
          section: "People",handler: () => {
              window.location.href = "/people/5_people/";
            },},{id: "people-ruijia-chen",
          title: 'Ruijia Chen',
          description: "ruijia.chen [at] wisc.edu",
          section: "People",handler: () => {
              window.location.href = "/people/6_people/";
            },},{id: "people-hazel-zhu",
          title: 'Hazel Zhu',
          description: "hzhu339 [at] wisc.edu",
          section: "People",handler: () => {
              window.location.href = "/people/7_people/";
            },},{id: "people-ben-schyler-kosa",
          title: 'Ben Schyler Kosa',
          description: "bkosa [at] cs.wisc.edu",
          section: "People",handler: () => {
              window.location.href = "/people/8_people/";
            },},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%79%75%68%61%6E%67.%7A%68%61%6F@%63%73.%77%69%73%63.%65%64%75", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/yuhangzhao1", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/yuhang-zhao-6739a739", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=yeNjTZUAAAAJ", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/yuhangzhao1", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];

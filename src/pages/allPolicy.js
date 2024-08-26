// pages/allPolicy.js
import Head from 'next/head';
import Script from 'next/script';
import React, { useState } from 'react';
import { Accordion, AccordionSummary, AccordionDetails, Typography, Container , Box } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Layout as DashboardLayout } from 'src/layouts/dashboard/layout';

const Page = () => {
  const [expanded, setExpanded] = useState('');

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <Container>
      <Head>
        <title>Policy</title>
        <meta name="viewport" content="initial-scale=1, width=device-width" />
        <meta name="description" content="Play Ludo on Bhaarat Ludo and win real cash prizes. Join now and enjoy the game! Explore both Bhaarat Ludo and Bharat Ludo for exciting gameplay." />
        <meta property="og:title" content="Bhaarat Ludo - Win Real Cash" />
        <meta property="og:description" content="Play Ludo on Bhaarat Ludo and win real cash prizes. Join now and enjoy the game! Explore both Bhaarat Ludo and Bharat Ludo for exciting gameplay." />
        <meta property="og:image" content="https://bhaaratludov2.blr1.cdn.digitaloceanspaces.com/backgroundsite.PNG.digitaloceanspaces.com/sitebackground.JPG" />
        <meta property="og:url" content="https://bhaaratludo.com/" />
        <link rel="canonical" href="https://bhaaratludo.com/" />
      </Head>
      <Script async src="https://www.googletagmanager.com/gtag/js?id=G-L966B58DGW"></Script>
      <Script
        id="google-analytics"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-L966B58DGW');
          `,
        }}
      />
      <Box display="flex" justifyContent="center" marginTop={1}> 
      <Typography variant="h4" component="h1" gutterBottom>
        Policies
      </Typography>
      </Box>
      <Accordion expanded={expanded === 'panel1'} onChange={handleChange('panel1')}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1a-content"
          id="panel1a-header"
        >
          <Typography>Terms & Conditions</Typography>
        </AccordionSummary>
        <AccordionDetails>
        <Typography component="div">
            <p>These terms and conditions of use (“Terms”) along with privacy policy (“Privacy Policy”) forms a legally binding agreement (“Agreement”) between You and us (bhaaratludo.com).</p>
            <p>Hence, We insist that You read these Terms and Privacy Policy and let Us know if You have any questions regarding the same. We will try Our best to answer Your queries.</p>

            <h4>A. USERS’ APPROVAL</h4>
            <ol>
              <li>Users approve of and accept our Agreement by:
                <ol type="a">
                  <li>reading all terms and conditions</li>
                  <li>reading all rules of this app</li>
                </ol>
              </li>
              <li>Users may accept this Agreement only if:
                <ol type="a">
                  <li>Such User is a natural person, is of the legal age (18 years or older), eligibility and mental capacity to form a binding contract with us.</li>
                  <li>Such User is a not a resident of Tamil Nadu, Andhra Pradesh, Telangana, Assam, Orissa, Kerala, Sikkim, Nagaland, or Gujarat.</li>
                  <li>Such User is a juristic person, is lawfully existing, and has all the authorizations, permits, and allowances to enter into this Agreement and form a binding contract.</li>
                  <li>Such User is not legally barred or restricted from using the App.</li>
                </ol>
              </li>
              <li>You understand that We want You to not use the App if You do not understand, approve of, or accept all the terms specified in this Agreement. Hence, You are requested to read these Terms and Privacy Policy carefully and understand the Agreement before You accept it and agree to be bound by it.</li>
              <li>The Agreement shall govern the relationship of each User with us. However, We may also execute separate written agreements with its Users. In case of conflict between terms of such separate written agreement and this Agreement, the terms of the separate written agreement shall prevail.</li>
            </ol>

            <h4>B. PROVISION OF THE APP</h4>
            <ol>
              <li>Section 12 of the Public Gambling Act, 1867 provides that games of mere skill are exempt from the application of the Act. The Supreme Court of India and various High Courts in India have opined that a game of mere skill is a game “in which, although the element of chance necessarily cannot be entirely eliminated, success depends principally upon the superior knowledge, training, attention, experience and adroitness of the player. A game of skill is one in which the element of skill predominates over the element of chance.” No penalty can be imposed upon a person for playing such games of skill.</li>
              <li>Users must note that ‘Ludo’ game available for challenge in our platform is ‘Games of Skill’, under Indian law, and that we do not support, endorse or offer to Users ‘games of chance’ for money. While ‘Games of Skill’ do not have a comprehensive definition, they are those games where the impact of a player’s effort and skill on the outcome of a game is higher than the impact of luck and chance.</li>
              <li>It may be noted that States are permitted, by the Indian Constitution, to enact laws regulating betting and gambling in their respective jurisdictions. In furtherance of these powers, various States have enacted anti-gambling legislations. Such legislations are largely in concert with the Public Gambling Act of 1867 (and include the exception of “games of skill”). Where a State legislation on gambling exists, it prevails over the Public Gambling Act of 1867. In this regard, the Assam Game and Betting Act, 1970 and Orissa (Prevention of) Gambling Act, 1955 and Telangana State Gaming (Amendment) Ordinance and High Court Judgment in Gujarat, 2017 prohibits games with money stakes and also do not create an exception for games of skill. Therefore, currently, residents of Assam, Odisha, Telangana and Gujarat are not permitted to play on our site.</li>
              <li>The game rules are clearly defined on this platform and Users are encouraged to read, understand and follow these rules to be successful in these games.</li>
              <li>The games on our platform are ‘Games of Skills’, such that the outcome/success in the games is directly dependent on the User’s effort, performance and skill. By choosing how to play, the actions of Users shall have a direct impact on the game.</li>
              <li>Every game will have some elements of chance, but in the form of challenges/obstacles that a User would be able to overcome using his/her skills and knowledge of the game. Elements of luck are present in every game to add thrill and excitement, but no two attempts at a game are identical so Users must use their skills in order to be successful.</li>
              <li>Since the games available on our platform can be won through Users’ skills and such skills may be enhanced with practice and experience, the performance of a User may improve with time and practice.</li>
              <li>Certain games may have pre-determined outcomes (Ludo), and these outcomes are achievable by Users using their skills.</li>
            </ol>

            <h4>C. GAME RULES</h4>
            <ol>
              <li>Player who sets a challenge will share a room id/room code with his/her opponent.</li>
              <li>On winning both players have to update their results in the following manner:
                <ol type="a">
                  <li>if you have won, select ‘Won’ option and upload a winning screenshot of the game.</li>
                  <li>if you have lost, select ‘Lost’ option.</li>
                  <li>if the match is not started and both parties don't want to play, select ‘Cancel’ option.</li>
                </ol>
              </li>
              <li>Users must have to record every game, and if any player is hacking or cheating a game, contact support.</li>
              <li>If the game is not started, if you haven't played a single move yourself, please show the recording of the game to support. The game will be canceled only if you have a recording.</li>
              <li>If you don't have any proof against player cheating and error in the game, you will be considered as lost.</li>
              <li>If you have not moved a single pawn or no pawn is open at home, your game will be canceled.</li>
              <li>If your opponent leaves the match purposely in the starting or initial game, and the opponent doesn't have any valid proof for cancellation, you will be awarded the win.</li>
            </ol>

            <h4>D. DEPOSIT / WITHDRAWAL</h4>
            <ol>
              <li>Players can deposit their balance in the myWallet section.
                <p><strong>Important:-</strong> If we detect any type of suspicious transaction/activity in your account, in such cases we have rights to Block your account temporarily. Kindly contact Admins in such cases and provide the needed details to Un-block your account.</p>
              </li>
              <li>Players can take withdrawal by setting a Sell Request on your app.</li>
              <li>Deposit and withdrawal requests are completed by support at any time.</li>
              <li>Any wrong payment detail given by you will not be considered for a refund.</li>
              <li>Once a withdrawal is done, you don't have any authority to raise any query.</li>
              <li>If the withdrawal request goes pending, the user must have to wait for 24 hours.</li>
            </ol>

            <h4>E. PENALTY FOR WRONG UPDATES</h4>
            <ol>
              <li>If you put the wrong update on any match, you will be charged a penalty of:
                <ol type="a">
                  <li>if your game is below 1000, the penalty will be 10%.</li>
                  <li>if your game is above 1000 and below 5000, the penalty will be 50 flat.</li>
                  <li>if your game is above 5000 and below 10000, the penalty will be 100 flat.</li>
                </ol>
              </li>
              <li>If you don't update the result after losing, you will be charged a penalty of 25 flat.</li>
              <li>Players can have only a single account in case multiple accounts are found, We have the authority to ban those accounts permanently & add a penalty.</li>
            </ol>

            <h4>F. COMMISSION CHARGES</h4>
            <ol>
              <li>Net 5% commission will be charged on the challenge amount.</li>
            </ol>
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion expanded={expanded === 'panel2'} onChange={handleChange('panel2')}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel2a-content"
          id="panel2a-header"
        >
          <Typography>Cancellation & Refund Policy</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
          <h4>Refund Policy:</h4>
          <p>Thanks for connecting with <strong>  BhaaratLudo</strong>. If you are not entirely satisfied with your subscription, we are here to help.</p>
          
          <h4>Refunds Process:</h4>
          <p>Once we receive your Refund request, we will inspect it and notify you on the status of your refund.

          If your refund request is approved, we will initiate a refund to your credit card (or original method of payment) within 7 working days. You will receive the credit within a certain amount of days, depending on your card issuer's policies.

           In case of unforeseen technical glitch, <strong> Bhaarat Ludo </strong> would refund subscription upon reviewing the complaint. Final decision lies with the company</p>
          </Typography>
          <h4>Return Policy:</h4>
          <p>Policy outlining the rules for returning purchased goods and services. This policy should include the return window, return requirements, and the process of return.</p>
          <h4>Shipping Policy:</h4>
          <p>Policy outlining the rules for shipping goods to the customer. It should include information like the shipping timeline, order tracking (optional), and the return process for both tangible and digital goods.</p>
          <h4>Refund/Cancellation Policy:</h4>
          <p>Policy informing the customer about the process of refund and exchanges that can occur due to a variety of reasons. The policy should include the refund processing time and mode of refund. In case no refund or cancellation is provided, it should be mentioned on the website.</p>
        </AccordionDetails>
      </Accordion>
      <Accordion expanded={expanded === 'panel3'} onChange={handleChange('panel3')}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel3a-content"
          id="panel3a-header"
        >
          <Typography>Privacy Policy</Typography>
        </AccordionSummary>
        <AccordionDetails>
        <Typography component="div">
            <h4>Introduction</h4>
            <p>This document explains how <strong> Bhaarat Ludo </strong> (https://www.bhaaratludo.com.com) collects, processes, stores, and/or shares any personal data and/or information from users (jointly referred to as “Information”). By accessing and/or using the Services you consent to the collection, transfer, manipulation, storage, disclosure, and other uses of your information as described in this Privacy Policy. If you have any concerns about providing data, or having it used in any manner permitted in this Privacy Policy, you should not use the Services. As set out in the terms and conditions relating to the Services (the “Terms”), you must be at least at legal age (minimum age of 18 years) to access and/or use the Services, or if legally possible, to access with your legal guardian consent, due authorization and agreement with this Privacy Policy.</p>

            <h4>The Information collected</h4>
            <p><strong> Bhaarat Ludo </strong> and/or third parties, including but not limited to business partners, advertising networks, analytics or search information providers, may collect and process the following data about you:</p>
            <ul>
              <li>Information that you provide when you fill in forms when accessing and/or using the Services, or when you create an account within the Services;</li>
              <li>Details of your use of the Services and the resources that you access;</li>
              <li>The correspondence between you and <strong> Bhaarat Ludo </strong> and any interactions, or with other users on the Service, the channels and/or any social media related;</li>
              <li>From third parties who hold data about you and who agree to share this data with us; and</li>
              <li>Information collected via cookies and other similar technologies and/or other mechanisms, as explained further below.</li>
            </ul>

            <h4>Personal Data</h4>
            <p>While using Our Service, We may ask You to provide Us with certain personally identifiable information that can be used to contact or identify You. Personally identifiable information may include, but is not limited to:</p>
            <ul>
              <li>Email address</li>
              <li>First name and last name</li>
              <li>Phone Number</li>
              <li>Address, State, Province, ZIP/Postal code, City</li>
            </ul>

            <h4>I. Cookies</h4>
            <p><strong> Bhaarat Ludo </strong> uses cookies and other similar technologies in the Services. These technologies operate either by placing a small file which stores some information on your computer or mobile device; and/or by accessing information on your device. Ludo Official Kings uses cookies and similar technologies to recognize you and your device, for example by identifying your IP address; to allow the Services to interact with a third party social network or platform where you have chosen to allow such interaction; to allow payment processes when you submit payment instructions; to enable <strong> Bhaarat Ludo </strong> and third parties to provide you with more customized services; and to collect data such as your device’s model, operating system and screen size, other applications installed on your device, and information about how you use the Services. By accessing and/or using the Services you consent to the use of cookies and similar technologies in accordance with this Privacy Policy. You can disable cookies through your web or mobile device browser settings but some features of the Services may not function properly. Alternatively, if you do not wish such data collection as described in this section, you should stop using the Services.</p>

            <h4>II. Ads</h4>
            <p>Advertisers on mobile devices sometimes use advertising identifiers to enable and optimize their advertising, to deliver tailor ads related to your interests (Interest-Based Advertising or IBA). These identifiers are non-permanent, non-personal, device identifiers. Ludo Official Kings and/or third parties may use your device’s advertising identifier and other information associated with it, to deliver ads that relate to your interests and to improve and measure the effectiveness of ad campaigns.</p>

            <h4>III. Location Information</h4>
            <p>You may choose to publish your location in your <strong> Bhaarat Ludo </strong> profile. You may also tell your location when you enable your device to send such location information. <strong> Bhaarat Ludo </strong> and/or third parties may use and store information about your location to provide special features, to deliver ads that relate to your interests and/or to improve and customize the Services.</p>

            <h4>IV. Links</h4>
            <p><strong> Bhaarat Ludo </strong> may keep track of how you interact with links across the Services, including email notifications, third-party services, and client applications, by redirecting clicks or through other means.</p>

            <h4>V. Log Data</h4>
            <p>Servers automatically record information created by your use of the Services. This data may include information such as your IP address, browser type, operating system, the referring web page, pages visited, location, your mobile carrier, device and application IDs, search terms, and cookie information. Log data is received when you interact with the Services. This data is used to provide the Services and to measure, customize, and improve them.</p>

            <h4>VI. Payment information</h4>
            <p>If you make a purchase in the Services, <strong> Bhaarat Ludo </strong> may collect the billing and financial information necessary to process the charges; and/or do so on behalf of the relevant payment service providers. Purchases of third party services are subject to the policies applicable to such provider.</p>

            <h4>VII. Third-party services</h4>
            <p><strong> Bhaarat Ludo </strong> uses a variety of third-party services to help its provision of the Services, such as hosting and other services. These third-party service providers may collect information sent by your browser as part of a web page request, such as cookies or your IP address, location and devices’ unique identifiers. Also, third-party ad partners may share information to measure ad quality and tailor ads, for example to display ads about things you may have already shown interest in.</p>

            <h4>VIII. Customer Support Correspondence</h4>
            <p>When you ask for assistance from <strong> Bhaarat Ludo </strong> customer support, the contact information you provide will be collected, as well as information about your game play or activity on the Service, your user ID number, and the correspondence and any information contained within. If available through the Services, you may provide <strong> Bhaarat Ludo </strong> with profile information to make public, such as a short biography, location, website, cell phone, a picture, information to customize your account, etc. Such contact information may be used to send you information about the Services or related information. You may use your account settings to unsubscribe from notifications from <strong> Bhaarat Ludo </strong> and/or from other users and find users you know. You may also unsubscribe by following the instructions contained within the notification or the instructions on the Service. Also <strong> Bhaarat Ludo </strong> may use your contact information to help others find your account, including through third-party services and client applications. Providing any additional information described in this section is entirely optional.</p>

            <h4>Use of Information</h4>
            <p>When you create or configure an account in the Services, you provide some personal information, such as your name, username, password, email address and any other information as required from time to time. Some of this information, for example, your name and/or username, may be listed publicly on the Services, including on your profile page and in search results. You agree that <strong> Bhaarat Ludo </strong> and/or third parties on its behalf and/or its partners may use the Information for the purposes of contacting you as part of customer support; to send you updates or information about the Services; managing your account and relationship with the Service and improving your experience when you use it, improving the Services, research, surveying, and engaging with you, for example by sending you communications for these purposes; marketing and promotion of the Services or products; to personalize and optimize the Services, promotional content and/or advertising; to create reports, analysis or similar services for the purposes of research or business intelligence.</p>

            <h4>Information sharing and disclosure</h4>
            <p><strong> Bhaarat Ludo </strong> will only share your data with third parties according to the Privacy Policy, as reasonably necessary in order to provide the Services, for example, by providing Information to suppliers that <strong> Bhaarat Ludo </strong> may use to fulfill the Services; where it is necessary to carry out your instructions, for example, to process a payment instruction your Information has to be provided to the payment processors; where your data is on an anonymous and aggregated basis, meaning you could not be personally identified from it; for the delivery of Interest-Based Advertising in the manner set out on this Privacy Policy; when you submit information as part of a competition or otherwise interact with any channel or social media, the information you submitted may be published; as it`s reasonably believed is permitted by law or regulation; in order to comply with any legal obligation, or in order to enforce or apply the Terms, this Privacy Policy and/or any other agreement with you; or to protect the rights and/or property of <strong> Bhaarat Ludo </strong> or third-party´s rights and/or property. <strong> Bhaarat Ludo </strong> may share or disclose your non-private information, such as public user profile information, public messages, e-mail, etc., or share or disclose your information in an anonymous or aggregated basis in a manner that does not allow your personal identification.</p>

            <h4>Interaction with social networks and/or platforms</h4>
            <p>You may allow the Services to interact with any third party social network and/or platforms, such as Facebook, Twitter, WhatsApp and any other networks/platforms which will provide data about you to Bhaarat Ludo. Since any other applications or websites different than the Services are owned by a third party, you must ensure that you read their terms of service and the applicable privacy policies. You understand that when you allow the Services to interact with any third party social network and/or platform, <strong> Bhaarat Ludo </strong> may share data about you with your contacts and other users of the Services and vice versa. This Data may include your name, profile picture, activity status, and information related to your use of the Services. You can change this by adjusting your settings with that third party provider.</p>
             

            <h4>Term</h4>
            <p><strong> Bhaarat Ludo </strong> may retain the Information for as long as is necessary to fulfill the purposes for which it was collected or as needed to provide the Services, even after you have discontinued or deleted any account, or after the end of the provision of the Services, if retention of such Information is reasonably necessary to comply with legal obligations, meet regulatory requirements, resolve disputes between users, prevent fraud, or any other use.</p>

            <h4>Protection of Information</h4>
            <p><strong> Bhaarat Ludo </strong> maintains appropriate technical and physical safeguards to protect Information against accidental or unlawful destruction or loss, alteration, unauthorized disclosures or access, and any other unlawful forms of processing of the data in its possession. However, Ludo Official Kings does not guarantee that Information will not be accessed, disclosed, altered or destroyed by breach of any of the abovementioned safeguards. Information may be transferred to and/or stored at worldwide destinations. Ludo Official Kings takes all steps reasonably necessary to ensure that Information is treated securely and in accordance with this Privacy Policy. In the event that <strong> Bhaarat Ludo </strong> is involved in a bankruptcy, merger, acquisition, reorganization or sale of assets, your information may be sold or transferred as part of that transaction. The undertakings in this Privacy Policy shall apply to the Information as transferred to the new entity.</p>
            <p>In the Services you may find links to third party websites. You understand that when you click on these links any data which you provide afterwards is subject to that third party's privacy policy and not to Ludo Official Kings’s. Consequently, <strong> Bhaarat Ludo </strong> takes no responsibility for the content, safety or security of any third party website. The Services are not directed to persons under legal age. Ludo Official Kings does not knowingly collect any Information from children under legal age. If you become aware that a child under legal age has provided personal information, steps will be taken to remove such information and terminate such account. If you become aware that any child has provided personal information without the essential legal guardian consent, please contact: <a href="mailto:support@bhaaratludo.com">support@bhaaratludo.com</a>. Irrespective of which country you reside in or supply information from, you authorize <strong> Bhaarat Ludo </strong> to store and/or use the Information according to this Privacy Policy in any country where <strong> Bhaarat Ludo </strong> may operate.</p>
            <p>Notwithstanding anything to the contrary in this Policy, <strong> Bhaarat Ludo </strong> may preserve or disclose your information to the extent reasonably necessary to comply with a law, regulation or legal request; to protect the safety of any person; to address fraud, security or technical issues; or to protect <strong> Bhaarat Ludo </strong>'s rights or property. However, nothing in this Privacy Policy is intended to limit any legal defenses or objections that you may have to a third party’s, including a government’s request to disclose your information. We want to make sure that your Information is accurate and up to date. You may ask to modify, correct or remove information with the tools and account settings of the Service, or otherwise by contacting <strong> Bhaarat Ludo </strong> at <a href="mailto:support@bhaaratludo.com">support@bhaaratludo.com</a>.</p>
            <p>If any court or other competent authority finds any of this Privacy Policy to be invalid or unenforceable, the other terms of this Privacy Policy will not be affected. This Privacy Policy is governed by and interpreted in accordance with the laws of Nagaland State Government as well as Republic of India. Any dispute arising in connection with this Privacy Policy will be subject to the exclusive jurisdiction of the courts located in the city of Jaipur/Rajasthan – India. You consent to the jurisdiction and venue in such courts and waive any objection as to inconvenient forum <strong> Bhaarat Ludo </strong> may revise or amend this Privacy Policy from time to time.</p>
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion expanded={expanded === 'panel4'} onChange={handleChange('panel4')}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel4a-content"
          id="panel4a-header"
        >
          <Typography>About Us</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            <p> <strong>Bhaarat Ludo</strong>  is a real-money online Tournaments gaming product.  </p>
            <p>We are an HTML5 game-publishing company and our mission is to make accessing games fast and easy by removing the friction of app-installs.</p>
            <p>Bhaarat Ludo is a skill-based real-money gaming platform accessible only for our users in India. It is accessible on https://www.bhaaratludo.com. On Bhaarat Ludo, users can compete for real cash in Tournaments and Battles. They can encash their winnings via popular options such as Paytm Wallet, UPI or Phonepe.</p>
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion expanded={expanded === 'panel5'} onChange={handleChange('panel5')}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel5a-content"
          id="panel5a-header"
        >
          <Typography>Contact Us</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
          borntowin428428@gmail.com
          <p>
          If you have any questions or need assistance, you can reach us directly on WhatsApp:
          <a href="https://wa.me/+919887164532" target="_blank" rel="noopener noreferrer">
          Contact us on WhatsApp
          </a>
          </p>
          </Typography>
        </AccordionDetails>
      </Accordion>
    </Container>
  );
};

Page.getLayout = (page) => (
  <DashboardLayout>
    {page}
  </DashboardLayout>
);

export default Page;

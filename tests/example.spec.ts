import { test, expect } from "@playwright/test";
import { convertSinglish } from "./convertSinhala"; 

const testCases = [
  {
    TC_ID: "Pos_Fun_0001",
    Test_case_name: "Convert simple daily sentence",
    Input: "mama gedhara yanavaa.",
    Expected_output: "මම ගෙදර යනවා."
  },
  {
    TC_ID: "Pos_Fun_0002",
    Test_case_name: "Convert compound sentence",
    Input: "api kaeema kanna yanavaa iita passe chithrapatayak balanavaa.",
    Expected_output: "අපි කෑම කන්න යනවා ඊට පස්සෙ චිත්‍රපටයක් බලනවා."
  },
  {
    TC_ID: "Pos_Fun_0003",
    Test_case_name: "Convert interrogative question",
    Input: "oyaa kavadhdha enna hithan inne?",
    Expected_output: "ඔයා කවද්ද එන්න හිතන් ඉන්නේ?"
  },
  {
    TC_ID: "Pos_Fun_0004",
    Test_case_name: "Convert imperative command",
    Input: "vahaama enna.",
    Expected_output: "වහාම එන්න."
  },
  {
    TC_ID: "Pos_Fun_0005",
    Test_case_name: "Convert future tense sentence",
    Input: "api heta enavaa.",
    Expected_output: "අපි හෙට එනවා."
  },
  {
    TC_ID: "Pos_Fun_0006",
    Test_case_name: "Greeting with time reference",
    Input: "kohomadha oyaata?",
    Expected_output: "කොහොමද ඔයාට?"
  },
  {
    TC_ID: "Pos_Fun_0007",
    Test_case_name: "Convert negative sentence",
    Input: "mama ehema karanne naehae.",
    Expected_output: "මම එහෙම කරන්නේ නැහැ."
  },
  {
    TC_ID: "Pos_Fun_0008",
    Test_case_name: "Affirmative agreement response",
    Input: "ov, eeka hari",
    Expected_output: "ඔව්, ඒක හරි"
  },
  {
    TC_ID: "Pos_Fun_0009",
    Test_case_name: "Negation pattern expression",
    Input: "mata eeka epaa",
    Expected_output: "මට ඒක එපා"
  },
  {
    TC_ID: "Pos_Fun_0010",
    Test_case_name: "Convert informal phrasing",
    Input: "ehema karapan.",
    Expected_output: "එහෙම කරපන්."
  },
  {
    TC_ID: "Pos_Fun_0011",
    Test_case_name: "Convert polite request",
    Input: "karuNaakaralaa mata podi udhavvak karanna puLuvandha?",
    Expected_output: "කරුණාකරලා මට පොඩි උදව්වක් කරන්න පුළුවන්ද?"
  },
  {
    TC_ID: "Pos_Fun_0012",
    Test_case_name: "Repeated emphasis pattern",
    Input: "tika tika",
    Expected_output: "ටික ටික"
  },
  {
    TC_ID: "Pos_Fun_0013",
    Test_case_name: "English brand name preservation",
    Input: "mama LinkedIn profile eka update karanavaa.",
    Expected_output: "මම LinkedIn profile එක update කරනවා."
  },
  {
    TC_ID: "Pos_Fun_0014",
    Test_case_name: "Technical term in context",
    Input: "Zoom meeting ekak thiyennee",
    Expected_output: "Zoom meeting එකක් තියෙන්නේ"
  },
  {
    TC_ID: "Pos_Fun_0015",
    Test_case_name: "Location name handling",
    Input: "siiyaa Galle yanna hadhannee.",
    Expected_output: "සීයා Galle යන්න හදන්නේ."
  },
  {
    TC_ID: "Pos_Fun_0016",
    Test_case_name: "English abbreviation usage",
    Input: "OTP eka email karanna.",
    Expected_output: "OTP එක email කරන්න."
  },
  {
    TC_ID: "Pos_Fun_0017",
    Test_case_name: "Question mark punctuation",
    Input: "meeka hariyata vaeda karanavaadha?",
    Expected_output: "මේක හරියට වැඩ කරනවාද?"
  },
  {
    TC_ID: "Pos_Fun_0018",
    Test_case_name: "Exclamation mark handling",
    Input: "supiri!",
    Expected_output: "සුපිරි!"
  },
  {
    TC_ID: "Pos_Fun_0019",
    Test_case_name: "Currency format handling",
    Input: "USD 1500 adha transfer karanna oonee.",
    Expected_output: "USD 1500 අද transfer කරන්න ඕනේ."
  },
  {
    TC_ID: "Pos_Fun_0020",
    Test_case_name: "Time format retention",
    Input: "mama 3.00 noon ta enavaa",
    Expected_output: "මම 3.00 noon ට එනවා"
  },
  {
    TC_ID: "Pos_Fun_0021",
    Test_case_name: "Convert past tense sentence",
    Input: "api iiyee gedhara giyaa.",
    Expected_output: "අපි ඊයේ ගෙදර ගියා."
  },
  {
    TC_ID: "Pos_Fun_0022",
    Test_case_name: "Compound sentence with conjunction",
    Input: "mama kaeema kanna yanavaa api passe kathaa karamu",
    Expected_output: "මම කෑම කන්න යනවා අපි පස්සෙ කතා කරමු"
  },
  {
    TC_ID: "Pos_Fun_0023",
    Test_case_name: "Complex conditional sentence",
    Input: "oya enavaanam mama balan innavaa",
    Expected_output: "ඔය එනවානම් මම බලන් ඉන්නවා"
  },
  {
    TC_ID: "Pos_Fun_0024",
    Test_case_name: "Long complex paragraph",
    Input: `adha kaalaye university lamayi adhyapanaya saha part time
vaedakata samaga jeevithaya samabala lesa kalamanaakaranne
karanavaa. lectures, assignments saha exams nisaa eyaalaa
kaalaya hariyata saDHahan karagena vaeda karanna oonee.
ehema unath, samahara lamayi stress saha mahansiya nisaa
hariyata nidhaganna bari venavaa saha eya eyaalaaage
kaarya shakthiya adu venna hethu venavaa.`,
    Expected_output: `අද කාලයෙ university ලමයි අද්යපනය සහ part time
වැඩකට සමග ජේවිතය සමබල ලෙස කලමනාකරන්නෙ
කරනවා. lectures, assignments සහ exams නිසා එයාලා
කාලය හරියට සඳහන් කරගෙන වැඩ කරන්න ඕනේ.
එහෙම උනත්, සමහර ලමයි stress සහ මහන්සිය නිසා
හරියට නිදගන්න bari වෙනවා සහ එය එයාලාඅගෙ
කාර්ය ශක්තිය අඩු වෙන්න හෙතු වෙනවා.`
  },
  {
    TC_ID: "Neg_Fun_0001",
    Test_case_name: "Joined words without spacing",
    Input: "mamagedharayanava",
    Expected_output: "මමගෙදරයනවා"
  },
  {
    TC_ID: "Neg_Fun_0002",
    Test_case_name: "Mixed Sinhala and Singlish causes",
    Input: "mama ගෙදර yanavaa",
    Expected_output: "මම ගෙදර යනවා"
  },
  {
    TC_ID: "Neg_Fun_0003",
    Test_case_name: "Multiple spaces between words",
    Input: "mama         gedhara         innee",
    Expected_output: "මම ගෙදර ඉන්නේ"
  },
  {
    TC_ID: "Neg_Fun_0004",
    Test_case_name: "Long complex paragraph (Medical)",
    Input: `hospital eke doctors laa suggest kaLaa mama daily exercise routine ekak follow karanna kiyalaa. api morning 6.00 AM walata wake venavayi, passe 30 minutes jogging karannaayi, ehemai evening 5.30 PM walata yoga session ekakuth karannaayi recommend kaLaa. diet plan ekatath adaalava karanavayi onei, breakfast ekata oats porridge saha fruits kanna onei, lunch ekata brown rice ekka vegetables curry kanna onei, dinner ekata soup ekka light meal ekak thiyanavayi onei. medication schedule ekakuth dunnaa, morning ekata blood pressure tablet ekak, afternoon ekata vitamin supplement ekak, night ekata cholesterol medication ekak kanna kiyalaa. additionally, weekly health checkup ekakatath yanna onei laboratory tests walata - blood sugar test, cholesterol test, liver function test ellaama karanna kiyalaa. mama godaak sthirayen follow karanna hadanne mona hariyatama health condition eka improve karanna ganna.`,
    Expected_output: `රෝහලෙ වෛද්යවරුන් යෝජනා කරනවා කළා මම දෛනික ව්‍යායාම චර්යාවක් අනුගමනය කරන්න කියලා. අපි උදෑසන 6.00ට වලට අවදි වෙනව, පස්සේ මිනිත්තු 30 ජෝගිං කරන්නයි,
 එහෙමයි සවස 5.30 PM වලට යෝග සැසියකුත් කරන්නයි නිර්දේශ කළා. ආහාර සැලැස්මකට එකටත් අදාලව 
කරනවයි ඕනෙයි, උදෑසන ආහාරය එකට ඕට්ස් කැඳ සහ පළතුරු කන්න ඕනෙයි, දිවා ආහාරය එකට දුඹුරු බත් එක්ක එළවළු කරි කන්න ඕනෙයි, 
රාත්රී ආහාරය එකට සුප් එක්ක සැහැල්ලු අහාරයක් එකක් තියනවයි ඕනෙයි. ඖෂධ කාලසටහන එකක්උත් දුන්නා, උදෑසන  එකට 
රුධිර පීඩනය ටැබ්ලට් එකක්, 
සවසට විටමින් අතිරේකයක්, රාත්රී එකට කොලෙස්ටරෝල් ඖෂධ එකක් කන්න කියලා. අතිරේකව, සතිපතා සෞඛ්ය පරීක්ෂාව
එකටත් යන්න ඕනෙයි රසායනාගාර පරීක්ෂණ වලට - රුධිර සීනි පරීක්ෂාව, කොලෙස්ටරෝල් පරීක්ෂණය, අක්මා ක්රියාකාරී පරීක්ෂණය ඇල්ලාම කරන්න කියලා. 
මම ගොඩක් ස්ථිරයෙන් අනුගමනය  කරන්න හදන්නේ 
මොන හරියටම සෞඛ්ය තත්වය එක දියුණු කරගන්න.`
  },
  {
    TC_ID: "Neg_Fun_0005",
    Test_case_name: "Extremely informal slang",
    Input: "siraavata, ela kiri machan",
    Expected_output: "සිරාවට, එළ කිරි මචං"
  },
  {
    TC_ID: "Neg_Fun_0006",
    Test_case_name: "Multi-line input handling",
    Input: `api passee
kathaa karamu.
mama dhaen yanna oonee.`,
    Expected_output: "අපි පස්සේ කතා කරමු. මම දැන් යන්න ඕනේ."
  },
  {
    TC_ID: "Neg_Fun_0007",
    Test_case_name: "Parentheses in sentence",
    Input: "mama (adha) gedhara yanavaa",
    Expected_output: "මම (අද) ගෙදර යනවා"
  },
  {
    TC_ID: "Neg_Fun_0008",
    Test_case_name: "Multiple consecutive abbreviations",
    Input: "CPU, GPU, RAM tika oonee",
    Expected_output: "CPU, GPU, RAM ටික ඕනේ"
  },
  {
    TC_ID: "Neg_Fun_0009",
    Test_case_name: "Complex date with sentence",
    Input: "dhesaembar 12 dawasa api yamu",
    Expected_output: "දෙසැම්බර් 12 දවස අපි යමු"
  },
  {
    TC_ID: "Neg_Fun_0010",
    Test_case_name: "Ambiguous word with multiple meanings",
    Input: "para",
    Expected_output: "පාර"
  },
  {
    TC_ID: "Pos_UI_0001",
    Test_case_name: "Real-time output generation",
    Input: "mama gedhara yanavaa",
    Expected_output: "මම ගෙදර යනවා"
  }
];



// Dynamically create a Playwright test for each test case
for (const testCase of testCases) {
  test(`${testCase.TC_ID} - ${testCase.Test_case_name}`, async ({ page }) => {
    // Open your app
    await page.goto("https://www.swifttranslator.com/"); 

    // Call your actual conversion function
    const result = await convertSinglish(page, testCase.Input);

    // Assertion
    expect(result.trim()).toBe(testCase.Expected_output);
  });
}

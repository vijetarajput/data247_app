-- Lists every note and publishes the ones whose PDF is already in the private
-- `notes` bucket. Upload the four folders (SQL_Hindi, Python_Hindi, Excel,
-- PowerBI) to that bucket first, then run this. Safe to run again after adding
-- more files. Contains titles only: the note content is not in this repository.

insert into public.notes (module, language, position, title, storage_path) values
  ('sql', 'hi', 1, 'SQL Fundamentals', 'SQL_Hindi/DATA247_SQL_Fundamentals_Hindi.pdf'),
  ('sql', 'hi', 2, 'SQL Types', 'SQL_Hindi/DATA247_SQL_Types_Hindi.pdf'),
  ('sql', 'hi', 3, 'Aggregate Functions', 'SQL_Hindi/DATA247_SQL_Aggregate_Hindi.pdf'),
  ('sql', 'hi', 4, 'GROUP BY', 'SQL_Hindi/4.DATA247_SQL_Note4_GroupBy_Hindi.pdf'),
  ('sql', 'hi', 5, 'JOINs', 'SQL_Hindi/5.DATA247_SQL_Note5_JOINs_Hindi.pdf'),
  ('sql', 'hi', 6, 'Subqueries', 'SQL_Hindi/6.DATA247_SQL_Note6_Subqueries_Hindi.pdf'),
  ('sql', 'hi', 7, 'CASE WHEN', 'SQL_Hindi/7.DATA247_SQL_Note7_CASEWHEN_Hindi.pdf'),
  ('sql', 'hi', 8, 'String Functions', 'SQL_Hindi/8.DATA247_SQL_Note8_StringFunctions_Hindi.pdf'),
  ('sql', 'hi', 9, 'Date Functions', 'SQL_Hindi/9. DATA247_SQL_9_DateFunctions_Hindi.pdf'),
  ('sql', 'hi', 10, 'SQL Interview Questions', 'SQL_Hindi/10.DATA247_SQL_InterviewQ_Hindi.pdf'),
  ('sql', 'hi', 11, 'CTE and Window Functions', 'SQL_Hindi/11.DATA247_SQL_11_Hindi.pdf'),
  ('sql', 'hi', 12, 'Indexes, Views and Query Performance', 'SQL_Hindi/12.DATA247_SQL_12_Hindi.pdf'),
  ('python', 'hi', 1, 'Python Basics', 'Python_Hindi/1.DATA247_Python_Basics_Hindi.pdf'),
  ('python', 'hi', 2, 'Collections', 'Python_Hindi/2.DATA247_Python_Collections_Hindi.pdf'),
  ('python', 'hi', 3, 'If and Loops', 'Python_Hindi/3.DATA247_Python_IfLoops_Hindi.pdf'),
  ('python', 'hi', 4, 'Functions', 'Python_Hindi/4.DATA247_Python_Functions_Hindi.pdf'),
  ('python', 'hi', 5, 'Working with CSV Files', 'Python_Hindi/5.DATA247_Python_CSV_Hindi.pdf'),
  ('python', 'hi', 6, 'Pandas', 'Python_Hindi/6.DATA247_Python_Pandas_Hindi.pdf'),
  ('python', 'hi', 7, 'Filter and Sort', 'Python_Hindi/7.DATA247_Python_FilterSort_Hindi.pdf'),
  ('python', 'hi', 8, 'Merge', 'Python_Hindi/8.DATA247_Python_Merge_Hindi.pdf'),
  ('python', 'hi', 9, 'Data Cleaning', 'Python_Hindi/9.DATA247_Python_DataCleaning_Hindi.pdf'),
  ('python', 'hi', 10, 'NumPy', 'Python_Hindi/10.DATA247_Python_Note10_NumPy_Hindi.pdf'),
  ('python', 'hi', 11, 'Matplotlib', 'Python_Hindi/11.DATA247_Python_Matplotlib_Hindi.pdf'),
  ('python', 'hi', 12, 'Seaborn', 'Python_Hindi/12.DATA247_Python_Seaborn_Hindi.pdf'),
  ('python', 'hi', 13, 'Exploratory Data Analysis', 'Python_Hindi/13.DATA247_Python_EDA_Hindi.pdf'),
  ('python', 'hi', 14, 'Python Interview Questions', 'Python_Hindi/14.DATA247_Python_InterviewQ_Hindi.pdf'),
  ('excel', 'en', 1, 'QuickKart Foundation', 'Excel/1.1_QuickKart_Foundation.md.pdf'),
  ('excel', 'en', 2, 'The File Just Landed', 'Excel/1.2_The_File_Just_Landed.md.pdf'),
  ('excel', 'en', 3, 'Pull Sales Last Month', 'Excel/1.3_Pull_Sales_Last_Month.md.pdf'),
  ('excel', 'en', 4, 'Your Number and Suresh''s', 'Excel/2.Your_Number_And_Sureshs.md.pdf'),
  ('excel', 'en', 5, 'A Different Question', 'Excel/3.A_Different_Question.md.pdf'),
  ('excel', 'en', 6, 'Rank The Stores', 'Excel/5.Rank_The_Stores.md.pdf'),
  ('excel', 'en', 7, 'How Many Customers', 'Excel/6.How_Many_Customers.md.pdf'),
  ('excel', 'en', 8, 'Grocery Sales Profit', 'Excel/7.Grocery_Sales_Profit.md.pdf'),
  ('excel', 'en', 9, 'Targets File Fights Back', 'Excel/8.Targets_File_Fights_Back.md.pdf'),
  ('excel', 'en', 10, 'Grocery Margin Down', 'Excel/9.Grocery_Margin_Down.md.pdf'),
  ('excel', 'en', 11, 'Discounts Working', 'Excel/10.Discounts_Working.md.pdf'),
  ('excel', 'en', 12, 'Which Stores Need Attention', 'Excel/11.Which_Stores_Need_Attention.md.pdf'),
  ('excel', 'en', 13, 'Footfall Up Sales Flat', 'Excel/12.Footfall_Up_Sales_Flat.md.pdf'),
  ('excel', 'en', 14, 'Loyalty Programme Worth It', 'Excel/14.Loyalty_Programme_Worth_It.md.pdf'),
  ('power-bi', 'en', 1, 'The Interaction Blueprint', 'PowerBI/1.The_Interaction_Blueprint.pdf'),
  ('power-bi', 'en', 2, 'Chapter 2', 'PowerBI/2.powerbi_book_chapter.md.pdf'),
  ('power-bi', 'en', 3, 'The Excel Files Are a Mess: Cleaning Before Calculating', 'PowerBI/3.powerbi_book_chapter.md.pdf'),
  ('power-bi', 'en', 4, 'Why Does Everything Show the Same Number: Your First Broken Model', 'PowerBI/4.powerbi_book_chapter.md.pdf'),
  ('power-bi', 'en', 5, 'One Customer Many Orders: Cardinality and Cross-Filter Direction', 'PowerBI/5.One Customer Many Orders - Cardinality and Cross-Filter Direction.md.pdf'),
  ('power-bi', 'en', 6, 'We Need a Proper Calendar: Building the Date Table', 'PowerBI/6.We Need a Proper Calendar - Building the Date Table.md.pdf'),
  ('power-bi', 'en', 7, 'Your Number Is Wrong in the Total Row: Row Context vs Filter Context', 'PowerBI/7.Your Number Is Wrong in the Total Row - Row Context vs Filter Context.md.pdf'),
  ('power-bi', 'en', 8, 'Revenue per Order Is Showing Nonsense: Iterators Deep Dive', 'PowerBI/8.Revenue per Order Is Showing Nonsense - Iterators Deep Dive.md.pdf'),
  ('power-bi', 'en', 9, 'Why Does It Work in a Column but Not a Measure: Context Transition', 'PowerBI/9.Why Does It Work in a Column but Not a Measure - Context Transition.md.pdf'),
  ('power-bi', 'en', 10, 'This Formula Is Unreadable: Variables', 'PowerBI/10.This Formula Is Unreadable - Variables.md.pdf'),
  ('power-bi', 'en', 11, 'Counting Customers Correctly: COUNT COUNTROWS DISTINCTCOUNT', 'PowerBI/11.Counting Customers Correctly - COUNT COUNTROWS DISTINCTCOUNT.md.pdf'),
  ('power-bi', 'en', 12, 'I Want Ahmedabad Sales on Every Page: CALCULATE', 'PowerBI/12.I Want Ahmedabad Sales on Every Page - CALCULATE.md.pdf'),
  ('power-bi', 'en', 13, 'Show Each Store''s Share of Total: ALL and REMOVEFILTERS', 'PowerBI/13.Show Each Store''s Share of Total - ALL and REMOVEFILTERS.md.pdf'),
  ('power-bi', 'en', 14, 'Compare Store vs Its Region: ALLEXCEPT', 'PowerBI/14.Compare Store vs Its Region - ALLEXCEPT.md.pdf'),
  ('power-bi', 'en', 15, 'Why Did the Slicer Stop Working: KEEPFILTERS and ALLSELECTED', 'PowerBI/15.Why Did the Slicer Stop Working - KEEPFILTERS and ALLSELECTED.md.pdf'),
  ('power-bi', 'en', 16, 'Premium Customers Buying Electronics: FILTER Done Right', 'PowerBI/16.Premium Customers Buying Electronics - FILTER Done Right.md.pdf'),
  ('power-bi', 'en', 17, 'Sales by Order Date AND Delivery Date: USERELATIONSHIP', 'PowerBI/17.Sales by Order Date AND Delivery Date - USERELATIONSHIP.md.pdf'),
  ('power-bi', 'en', 18, 'Bring Category Next to Every Sale: RELATED vs LOOKUPVALUE', 'PowerBI/18.Bring Category Next to Every Sale - RELATED vs LOOKUPVALUE.md.pdf'),
  ('power-bi', 'en', 19, 'Which Suppliers Feed Our Best Products: Expanded Tables and CROSSFILTER', 'PowerBI/19.Which Suppliers Feed Our Best Products - Expanded Tables and CROSSFILTER.md.pdf'),
  ('power-bi', 'en', 20, 'YTD But Our Year Starts in April: TOTALYTD and DATESYTD', 'PowerBI/20.YTD But Our Year Starts in April - TOTALYTD and DATESYTD.md.pdf'),
  ('power-bi', 'en', 21, 'This Month vs Same Month Last Year: SAMEPERIODLASTYEAR vs DATEADD', 'PowerBI/21.This Month vs Same Month Last Year - SAMEPERIODLASTYEAR vs DATEADD.md.pdf'),
  ('power-bi', 'en', 22, 'Growth Percent Without Errors: DIVIDE and BLANK Handling', 'PowerBI/22.Growth Percent Without Errors - DIVIDE and BLANK Handling.md.pdf'),
  ('power-bi', 'en', 23, 'Festival Season Comparison: Custom Time Intelligence', 'PowerBI/23.Festival Season Comparison - Custom Time Intelligence.md.pdf'),
  ('power-bi', 'en', 24, 'You Can''t SUM a Balance: Semi-Additive Measures', 'PowerBI/24.You Can''t SUM a Balance - Semi-Additive Measures.md.pdf'),
  ('power-bi', 'en', 25, 'Branch Managers See Only Their Branch: Row-Level Security', 'PowerBI/25.Branch Managers See Only Their Branch - Row-Level Security.md.pdf'),
  ('power-bi', 'en', 26, 'The Bank Won''t Give Us the Data: DirectQuery and Composite Models', 'PowerBI/26.The Bank Won''t Give Us the Data - DirectQuery and Composite Models.md.pdf'),
  ('power-bi', 'en', 27, 'The Refresh Takes 4 Hours: Incremental Refresh', 'PowerBI/27.The Refresh Takes 4 Hours - Incremental Refresh.md.pdf'),
  ('power-bi', 'en', 28, 'The Dashboard Takes 40 Seconds: Performance Optimization', 'PowerBI/28.The Dashboard Takes 40 Seconds - Performance Optimization.md.pdf'),
  ('power-bi', 'en', 29, 'Take It Live: Power BI Service and Deployment', 'PowerBI/29.Take It Live - Power BI Service and Deployment.md.pdf'),
  ('power-bi', 'en', 30, 'The 50 Questions That Actually Get Asked: Interview War Room', 'PowerBI/30.The 50 Questions That Actually Get Asked - Interview War Room.md.pdf'),
  ('power-bi', 'en', 31, 'Tell Me About Your Project: Presenting Your Portfolio', 'PowerBI/31.Tell Me About Your Project - Presenting Your Portfolio.md.pdf'),
  ('power-bi', 'en', 32, 'PL-300 Fast Track: Mapping This Book to the Exam', 'PowerBI/32.PL-300 Fast Track - Mapping This Book to the Exam.md.pdf'),
  ('power-bi', 'en', 33, 'Scenario Rounds: Live Problem Solving Under Pressure', 'PowerBI/33.Scenario Rounds - Live Problem Solving Under Pressure.md.pdf')
on conflict (module, language, position) do update
  set title = excluded.title, storage_path = excluded.storage_path;

-- Point each note at its uploaded file. Names are compared by letters and
-- digits only, because downloading from Drive can change characters such as '.
update public.notes n
set storage_path = o.name
from storage.objects o
where o.bucket_id = 'notes'
  and regexp_replace(lower(o.name), '[^a-z0-9]', '', 'g')
      like '%' || regexp_replace(lower(n.storage_path), '[^a-z0-9]', '', 'g');

update public.notes n
set is_published = exists (
  select 1 from storage.objects o where o.bucket_id = 'notes' and o.name = n.storage_path
);

-- What is live now, and what is still missing its file.
select module, language,
       count(*) filter (where is_published) as live,
       count(*) filter (where not is_published) as file_missing
from public.notes group by module, language order by module, language;

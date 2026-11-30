# Lab 6 — my answers
Name: Ismacil Abdi · Admission number: 226809

1. In process-delivery.php, the browser already checks the member number.
   Why does PHP check it again? Name one way the browser's check can be skipped.

  PHP checks again because the visitor can change the browser check

2. In my INSERT, bind_param has the letters 'issd'. What does each letter
   stand for, and which value does it go with?

  i is for whole number and goes with farmer_id. s is for text and goes with $date and $session. d is for decimal and goes with $litres.
3. Why is Delete a small form sent by post, while Edit is a link?
Edit is a link because opening a form to view current values does not modify data.  Delete changes data, so it is sent by post, because if it were a link, a search engine could delete rows by accident
   

4. Someone opens deliveries.php?date=' OR '1'='1 on my site.
   What happens, and why does my prepared statement not run it as SQL?
(The page shows 0 deliveries, because the prepared statement treats ' OR '1'='1 as only a value to look for, not as SQL.)
  


-- Query to get day and total revenue for each day
SELECT
	DATE(InvoiceDate) AS day,
	SUM(Quantity * UnitPrice) AS total_revenue,
	SUM(SUM(Quantity * UnitPrice)) OVER (ORDER BY DATE(InvoiceDate)) AS running_total_revenue
FROM Online_Retail
GROUP BY day
ORDER BY day;


select *
from online_retail

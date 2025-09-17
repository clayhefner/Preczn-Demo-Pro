import React, { useMemo } from "react";
import { Card, Typography } from "antd";
import Chart from "react-apexcharts";

const { Title } = Typography;

export default function TransactionsChart({ transactions }) {
  const chartData = useMemo(() => {
    if (!transactions || transactions.length === 0) {
      return {
        series: [],
        options: {
          chart: {
            id: "transactions-timeline",
            type: "line",
            height: 350,
            toolbar: {
              show: true,
            },
          },
          xaxis: {
            categories: [],
            title: {
              text: "Date",
            },
          },
          yaxis: [
            {
              title: {
                text: "Transaction Count",
              },
              seriesName: "Transaction Count",
            },
            {
              opposite: true,
              title: {
                text: "Amount ($)",
              },
              seriesName: "Transaction Amount",
            },
          ],
          title: {
            text: "Transactions Over Time",
            align: "left",
          },
          stroke: {
            width: [3, 3],
            curve: "smooth",
          },
          colors: ["#1890ff", "#52c41a"],
          legend: {
            show: true,
            position: "top",
          },
          markers: {
            size: 5,
            hover: {
              size: 7,
            },
          },
          tooltip: {
            shared: true,
            intersect: false,
            y: [
              {
                formatter: function (y) {
                  return y + " transactions";
                },
              },
              {
                formatter: function (y) {
                  return "$" + y.toLocaleString();
                },
              },
            ],
          },
        },
      };
    }

    // Group transactions by date
    const transactionsByDate = transactions.reduce((acc, transaction) => {
      const date = transaction.date;
      if (!acc[date]) {
        acc[date] = {
          count: 0,
          totalAmount: 0,
          completedAmount: 0,
        };
      }
      acc[date].count++;
      
      // Parse amount (remove $ and commas)
      const amount = parseFloat(transaction.amount.replace(/[$,]/g, ""));
      acc[date].totalAmount += amount;
      
      // Only count completed transactions for amount calculation
      if (transaction.status === "Completed" && transaction.type === "Payment") {
        acc[date].completedAmount += amount;
      }
      
      return acc;
    }, {});

    // Sort dates and prepare data for chart
    const sortedDates = Object.keys(transactionsByDate).sort((a, b) => new Date(a) - new Date(b));
    
    const transactionCounts = sortedDates.map(date => transactionsByDate[date].count);
    const transactionAmounts = sortedDates.map(date => transactionsByDate[date].completedAmount);
    const formattedDates = sortedDates.map(date => new Date(date).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    }));

    return {
      series: [
        {
          name: "Transaction Count",
          type: "line",
          data: transactionCounts,
        },
        {
          name: "Transaction Amount",
          type: "line",
          yAxisIndex: 1,
          data: transactionAmounts,
        },
      ],
      options: {
        chart: {
          id: "transactions-timeline",
          type: "line",
          height: 350,
          toolbar: {
            show: true,
            tools: {
              download: true,
              selection: true,
              zoom: true,
              zoomin: true,
              zoomout: true,
              pan: true,
              reset: true,
            },
          },
          animations: {
            enabled: true,
            easing: 'easeinout',
            speed: 800,
          },
        },
        xaxis: {
          categories: formattedDates,
          title: {
            text: "Date",
            style: {
              fontSize: "14px",
              fontWeight: 600,
            },
          },
          labels: {
            style: {
              fontSize: "12px",
            },
          },
        },
        yaxis: [
          {
            title: {
              text: "Transaction Count",
              style: {
                color: "#1890ff",
                fontSize: "14px",
                fontWeight: 600,
              },
            },
            labels: {
              style: {
                colors: "#1890ff",
              },
              formatter: function (val) {
                return Math.floor(val);
              },
            },
            seriesName: "Transaction Count",
          },
          {
            opposite: true,
            title: {
              text: "Amount ($)",
              style: {
                color: "#52c41a",
                fontSize: "14px",
                fontWeight: 600,
              },
            },
            labels: {
              style: {
                colors: "#52c41a",
              },
              formatter: function (val) {
                return "$" + val.toLocaleString();
              },
            },
            seriesName: "Transaction Amount",
          },
        ],
        title: {
          text: "Transactions Over Time",
          align: "left",
          style: {
            fontSize: "18px",
            fontWeight: 600,
            color: "#262626",
          },
        },
        subtitle: {
          text: "Daily transaction count and completed payment amounts",
          align: "left",
          style: {
            fontSize: "14px",
            color: "#8c8c8c",
          },
        },
        stroke: {
          width: [3, 3],
          curve: "smooth",
        },
        colors: ["#1890ff", "#52c41a"],
        legend: {
          show: true,
          position: "top",
          horizontalAlign: "right",
          fontSize: "14px",
          markers: {
            width: 12,
            height: 12,
          },
        },
        markers: {
          size: 5,
          hover: {
            size: 7,
          },
        },
        grid: {
          borderColor: "#f0f0f0",
          strokeDashArray: 5,
        },
        tooltip: {
          shared: true,
          intersect: false,
          theme: "light",
          style: {
            fontSize: "12px",
          },
          y: [
            {
              formatter: function (y) {
                return y + " transactions";
              },
            },
            {
              formatter: function (y) {
                return "$" + y.toLocaleString();
              },
            },
          ],
        },
        responsive: [
          {
            breakpoint: 768,
            options: {
              chart: {
                height: 300,
              },
              legend: {
                position: "bottom",
              },
            },
          },
        ],
      },
    };
  }, [transactions]);

  return (
    <Card>
      <Title level={4} style={{ marginBottom: 16 }}>
        Transaction Analytics
      </Title>
      <Chart
        options={chartData.options}
        series={chartData.series}
        type="line"
        height={350}
      />
    </Card>
  );
}

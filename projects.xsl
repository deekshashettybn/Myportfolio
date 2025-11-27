<?xml version="1.0" encoding="UTF-8"?>

<xsl:stylesheet version="1.0"
    xmlns:xsl="http://www.w3.org/1999/XSL/Transform">

    <xsl:output method="html" indent="yes"/>

    <xsl:template match="/">
        <html>
            <head>
                <title>XML + XSLT Projects</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        background:#f6e8ff;
                        padding:20px;
                    }
                    h1 {
                        color:#6a00b7;
                        text-align:center;
                    }
                    .project-box {
                        background:white;
                        margin:15px 0;
                        padding:15px;
                        border-radius:12px;
                        box-shadow:0 0 10px rgba(0,0,0,0.1);
                    }
                    .title {
                        font-size:20px;
                        color:#8b00ff;
                        font-weight:bold;
                    }
                    .tech {
                        color:#333;
                        font-size:14px;
                        margin-top:5px;
                    }
                    .desc {
                        margin-top:10px;
                    }
                </style>
            </head>

            <body>
                <h1>XML + XSLT Project List</h1>

                <xsl:for-each select="portfolio/projects/project">
                    <div class="project-box">
                        <div class="title">
                            <xsl:value-of select="title"/>
                        </div>

                        <div class="tech">
                            <b>Technology:</b> <xsl:value-of select="technology"/>
                        </div>

                        <div class="desc">
                            <xsl:value-of select="description"/>
                        </div>

                        <div style="margin-top:5px; color:#555;">
                            <b>Year:</b> <xsl:value-of select="year"/>
                        </div>
                    </div>
                </xsl:for-each>
            </body>
        </html>
    </xsl:template>

</xsl:stylesheet>

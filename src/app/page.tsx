import SchedulePanel from "../components/SchedulePanel/SchedulePanel";
import LiveHeaderCta from "../components/LiveHeaderCta/LiveHeaderCta";
import { Box, Card, Text } from "../ui/components";
import { getQueryClient } from "@/utils/getQueryClient";
import { HydrationBoundary, dehydrate } from "@tanstack/react-query";
import {
  SCHEDULE_ENTRIES_QUERY_KEY,
  scheduleEntriesQueryFn,
} from "@/queries/scheduleEntriesQuery";

export default async function HomePage() {
  const queryClient = getQueryClient();

  await queryClient.prefetchQuery({
    queryKey: SCHEDULE_ENTRIES_QUERY_KEY,
    queryFn: scheduleEntriesQueryFn,
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Box
        css={{
          minHeight: "100vh",
          backgroundColor: "bg",
          color: "fg",
        }}
      >
        <Box
          as="header"
          css={{
            position: "sticky",
            top: 0,
            zIndex: 10,
            backgroundColor: "surface",
            borderBottomWidth: "1px",
            borderBottomStyle: "solid",
            borderBottomColor: "divider",
          }}
        >
          <Box
            css={{
              width: "100%",
              padding: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
            }}
          >
            <LiveHeaderCta />
          </Box>
        </Box>

        <Box
          as="main"
          css={{
            padding: "26px 24px 64px 24px",
          }}
        >
          <Box
            css={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: "430px 1px minmax(0, 1fr)",
              alignItems: "start",
              gap: 0,
            }}
          >
            <Box as="section" aria-label="Schedule" css={{ minWidth: 0 }}>
              <Card
                variant="surface"
                radius="6px"
                padding="none"
                css={{
                  backgroundColor: "surface",
                  borderWidth: "1px",
                  borderStyle: "solid",
                  borderColor: "surface2",
                  padding: "24px 8px",
                }}
              >
                <SchedulePanel />
              </Card>
            </Box>

            <Box
              role="presentation"
              aria-hidden="true"
              css={{
                width: "1px",
                backgroundColor: "divider",
                borderRadius: "full",
              }}
            />

            <Box
              as="section"
              aria-label="Content"
              css={{ minWidth: 0, paddingLeft: "28px" }}
            >
              <Card
                variant="surface"
                radius="6px 6px 0px 0px"
                padding="none"
                css={{
                  backgroundColor: "surface",
                  borderWidth: "1px",
                  borderStyle: "solid",
                  borderColor: "surface2",
                  padding: "72px 139px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <Box as="article" css={{ maxWidth: "602px", width: "100%" }}>
                  <Text
                    as="h1"
                    css={{
                      fontFamily:
                        "Roboto, var(--font-geist-sans, Arial, Helvetica, sans-serif)",
                      fontStyle: "normal",
                      fontWeight: 500,
                      fontSize: "30px",
                      lineHeight: "38px",
                      color: "textPrimary",
                      margin: 0,
                    }}
                  >
                    The standard Lorem Ipsum passage, used since the 1500s
                  </Text>

                  <Text
                    as="p"
                    css={{
                      fontFamily:
                        "Roboto, var(--font-geist-sans, Arial, Helvetica, sans-serif)",
                      fontStyle: "normal",
                      fontWeight: 400,
                      fontSize: "15px",
                      lineHeight: "24px",
                      color: "textPrimary",
                      marginTop: "24px",
                    }}
                  >
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                    ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    Duis aute irure dolor in reprehenderit in voluptate velit
                    esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
                    occaecat cupidatat non proident, sunt in culpa qui officia
                    deserunt mollit anim id est laborum.
                  </Text>

                  <Text
                    as="p"
                    css={{
                      fontFamily:
                        "Roboto, var(--font-geist-sans, Arial, Helvetica, sans-serif)",
                      fontStyle: "normal",
                      fontWeight: 400,
                      fontSize: "15px",
                      lineHeight: "24px",
                      color: "textPrimary",
                      marginTop: "24px",
                    }}
                  >
                    Sed ut perspiciatis unde omnis iste natus error sit
                    voluptatem accusantium doloremque laudantium, totam rem
                    aperiam, eaque ipsa quae ab illo inventore veritatis et
                    quasi architecto beatae vitae dicta sunt explicabo.
                  </Text>

                  <Text
                    as="p"
                    css={{
                      fontFamily:
                        "Roboto, var(--font-geist-sans, Arial, Helvetica, sans-serif)",
                      fontStyle: "normal",
                      fontWeight: 400,
                      fontSize: "15px",
                      lineHeight: "24px",
                      color: "textPrimary",
                      marginTop: "24px",
                    }}
                  >
                    Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut
                    odit aut fugit, sed quia consequuntur magni dolores eos qui
                    ratione voluptatem sequi nesciunt. Neque porro quisquam est,
                    qui dolorem ipsum quia dolor sit amet, consectetur, adipisci
                    velit, sed quia non numquam eius modi tempora incidunt ut
                    labore et dolore magnam aliquam quaerat voluptatem. Ut enim
                    ad minima veniam, quis nostrum exercitationem ullam corporis
                    suscipit laboriosam, nisi ut aliquid ex ea commodi
                    consequatur? Quis autem vel eum iure reprehenderit qui in ea
                    voluptate velit esse quam nihil molestiae consequatur, vel
                    illum qui dolorem eum fugiat quo voluptas nulla pariatur?
                  </Text>
                </Box>
              </Card>
            </Box>
          </Box>
        </Box>
      </Box>
    </HydrationBoundary>
  );
}

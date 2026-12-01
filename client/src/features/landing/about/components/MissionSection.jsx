import Row from "../../../../shared/components/layout/Row";
import Card from "../../../../shared/components/layout/Card";
import Image from "../../../../shared/components/ui/Image";
import Heading from "../../../../shared/components/typography/Heading";
import styled from "styled-components";
import diapr from "../../../../assets/images/brand/diapr.mp4";

const sectionItems = [
  {
    id: "for-puerto-rico",
    heading: "For Puerto Rico",
    body: "Debí ir a PR is a gamified scavenger hunt app designed to help people discover the hidden gems of Puerto Rico. Whether you’re a visitor seeking inspiration on where to go or a local wanting a fresh way to experience the island, the app transforms exploration into an adventure.",
    photo: diapr,
  },
  {
    id: "for-tourists",
    heading: "For Tourists",
    body: "By turning tourism into a game, it highlights overlooked destinations—beyond the usual beaches and resorts—encouraging users to create lasting memories through cultural landmarks, small businesses, and natural wonders.",
  },
  {
    id: "for-puerto-ricans",
    heading: "For Puerto Ricans",
    body: " The app also empowers a team of Ambassadors to continue designing and uploading more scavenger hunts for users. By curating new challenges around favorite spots, cultural traditions, or unique local experiences, these creators can showcase the Puerto Rico they love most. This not only helps promote hidden treasures across the island but also gives users a more authentic, community-driven way to explore.",
  },
];

const StyledMissionCard = styled(Card)`
  flex-direction: ${({ $index }) => ($index % 2 === 0 ? "row" : "row-reverse")};

  @media (max-width: 600px) {
    flex-direction: ${({ $index }) =>
      $index % 2 === 0 ? "column" : "column-reverse"};

    img {
      width: 100%;
    }
  }
`;

const StyledHeading = styled(Heading)`
  @media (max-width: 1000px) {
    font-size: var(--font-size-md);
  }

  @media (max-width: 450px) {
    font-size: var(--font-size-sm);
  }
`;

export default function MissionSection() {
  return (
    <Row>
      {sectionItems.map((item, index) => (
        <Row key={item.id} $gap="var(--gap-sm)">
          <StyledHeading as="h4" $color="var(--color-red-300)">
            {item.heading}
          </StyledHeading>
          <StyledMissionCard
            $cardColor="var(--color-light-0)"
            $index={index}
            $gap="var(--gap-lg)"
            $align="center"
          >
            <Row>{item.body}</Row>
            {item.photo && (
              <video
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                width="25%"
              >
                <source src={item.photo} />
              </video>
            )}
          </StyledMissionCard>
        </Row>
      ))}
    </Row>
  );
}

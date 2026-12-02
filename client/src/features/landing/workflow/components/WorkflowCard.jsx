import styled from "styled-components";
import Card from "../../../../shared/components/layout/Card";
import Row from "../../../../shared/components/layout/Row";
import Heading from "../../../../shared/components/typography/Heading";
import Button from "../../../../shared/components/ui/Button";
import WorkflowStep from "./WorkflowStep";
import RouterLink from "../../../../shared/components/routing/RouterLink";
import BlueCard from "../../../../assets/images/ui/blue-water.gif";
import RedCard from "../../../../assets/images/ui/red-sand.gif";
import Sand from "../../../../assets/images/ui/Sand.webp";

const StyledWorkFlowCard = styled(Card)`
  display: flex;
  justify-items: center;

  @media (max-width: 500px) {
    h2,
    h3,
    h5 {
      text-align: center;
    }
  }
`;

const StyledCTA = styled(Card)`
  text-align: center;
  align-items: center;

  h2,
  h3,
  h5 {
    text-align: center;
  }
`;

const WorkFlowCard = function ({ section, index }) {
  return (
    <StyledWorkFlowCard
      key={section.id}
      $gap="var(--gap-md)"
      $cardShadow="outsetSM"
      $shadowColor="var(--color-light-0)"
      $cardColor={
        section.cardColor === "red"
          ? `var(--color-red-200)`
          : `var(--color-light-100)`
      }
    >
      <Heading
        as="h2"
        $color="var(--color-yellow-200)"
        $shadowColor="var(--color-brown-400)"
      >
        {section.heading.toUpperCase()}
      </Heading>

      <Row>
        <Heading
          $color={
            section.cardColor === "red"
              ? `var(--color-light-200)`
              : `var(--color-blue-200)`
          }
          $shadowColor="var(--color-blue-400)"
          as="h3"
        >
          {section.tagline}
        </Heading>
      </Row>
      <Row>
        <Heading
          $color={
            section.cardColor === "red"
              ? `var(--color-light-200)`
              : `var(--color-dark-100)`
          }
          as="h5"
        >
          {section.description}
        </Heading>
      </Row>

      {section.sections.map((step, stepIndex) => (
        <WorkflowStep
          step={step}
          stepIndex={stepIndex}
          index={index}
          key={stepIndex}
        />
      ))}

      <StyledCTA
        $cardColor={`url(${Sand})`}
        $align="center"
        $cardShadow="outsetMD"
        $shadowColor="var(--color-light-0)"
      >
        <Row $gap="var(--gap-md)" $align="center">
          <Heading
            as="h3"
            $color="var(--color-yellow-200)"
            $shadowColor="var(--color-brown-400)"
          >
            {section.CTA.description.toUpperCase()}
          </Heading>
          <Row $direction="horizontal" $gap="var(--gap-lg)">
            <RouterLink to={section.CTA.primaryLink.href}>
              <Button $size="medium" $variation="secondary">
                {section.CTA.primaryLink.label}
              </Button>
            </RouterLink>

            <RouterLink to={section.CTA.secondaryLink.href}>
              <Button $size="medium" $variation="primary">
                {section.CTA.secondaryLink.label}
              </Button>
            </RouterLink>
          </Row>
        </Row>
      </StyledCTA>
    </StyledWorkFlowCard>
  );
};

export default WorkFlowCard;

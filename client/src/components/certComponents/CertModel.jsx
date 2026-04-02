import React from "react";
import logo from "../../assets/certAssets/logo.png";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
} from "@react-pdf/renderer";
import topImage from "../../assets/certAssets/Upper_shape_3_.png";
import middleImage from "../../assets/certAssets/SAwatermark.png";
import bottomImage from "../../assets/certAssets/bottomimg.png";
import signature from "../../assets/certAssets/signature.png";

const styles = StyleSheet.create({
  page: {
    backgroundColor: "#FAF9F6",
  },
  topImage: {
    position: "absolute",
    width: "500px",
    left: "0",
    top: "0",
  },
  middleImage: {
    position: "absolute",
    height: "400px",
    left: "200px",
    top: "100px",
  },

  bottomImage: {
    position: "absolute",
    width: "300px",
    right: "0",
    top: "435px",
  },
  logo: {
    position: "absolute",
    width: "100px",
    left: "350px",
    top: "525px",
  },

  heading1: {
    flexWrap: "wrap",
    position: "absolute",
    fontSize: "30",
    fontFamily: "Helvetica-Bold",
    fontWeight: "bold",
    top: "60px",
    right: "20",
  },
  heading2: {
    fontSize: "12",
    fontFamily: "Times-Roman",
    fontWeight: "bold",
    position: "absolute",
    top: "200px",
    left: "0",
    width: "100%",
    textAlign: "center",
  },

  heading3: {
    fontSize: "15",
    fontFamily: "Helvetica",
    fontWeight: "bold",
    position: "absolute",
    top: "95px",
    right: "20",
  },

  heading4: {
    fontSize: "12",
    fontFamily: "Times-Roman",
    fontWeight: "bold",
    position: "absolute",
    top: "300px",
    left: "0",
    width: "100%",
    textAlign: "center",
  },
  name: {
    fontSize: "40",
    fontFamily: "Times-BoldItalic",
    fontWeight: "bold",
    position: "absolute",
    top: "230px",
    left: "0",
    width: "100%",
    textAlign: "center",
  },

  course: {
    fontSize: "40",
    fontFamily: "Times-Bold",
    fontWeight: "bold",
    position: "absolute",
    top: "330px",
    left: "0",
    width: "100%",
    textAlign: "center",
  },

  heading5: {
    fontSize: "12",
    fontFamily: "Times-Roman",
    fontWeight: "bold",
    position: "absolute",
    top: "400px",
    left: "0",
    width: "100%",
    textAlign: "center",
  },

  line: {
    width: "120px",
    height: "1px",
    backgroundColor: "#000",
    borderWidth: "0",
    top: "485px",
    left: "150px",
  },

  directorName: {
    fontSize: "12",
    fontFamily: "Times-Roman",
    fontWeight: "bold",
    position: "absolute",
    top: "490px",
    left: "0",
    width: "50%",
    textAlign: "center",
  },

  directorTitle: {
    fontSize: "12",
    fontFamily: "Times-Roman",
    fontWeight: "bold",
    position: "absolute",
    top: "505px",
    left: "0",
    width: "50%",
    textAlign: "center",
  },

  signature: {
    position: "absolute",
    width: "100px",
    left: "160px",
    top: "470px",
  },

  certNum: {
    fontSize: "12",
    fontFamily: "Times-Roman",
    fontWeight: "bold",
    position: "absolute",
    top: "485px",
    right: "0",
    width: "50%",
    textAlign: "center",
  },
});

const CertModel = ({ firstName, lastName, date, courseName, certNum }) => {
  const fullName = `${firstName} ${lastName}`;
  console.log(courseName);

  return (
    <Document size="A4">
      <Page orientation="landscape" style={styles.page}>
        <View>
          <View>
            <View style={styles.header}>
              <Image style={styles.topImage} src={topImage} />
            </View>
            <View>
              <Image style={styles.middleImage} src={middleImage} />
            </View>
            <View>
              <Image style={styles.bottomImage} src={bottomImage} />
            </View>
            <View>
              <Image style={styles.logo} src={logo} />
            </View>
          </View>
        </View>
        <View>
          <View style={styles.heading1}>
            <Text>CERTIFICATE OF ACHIEVEMENT</Text>
          </View>
          <View style={styles.heading2}>
            <Text>
              The Board of Directors of Stark Agile hereby award this
              certificate of achievement to:
            </Text>
          </View>
          <View style={styles.heading3}>
            <Text>Awarded: {date}</Text>
          </View>
          <View style={styles.name}>
            <Text>{fullName}</Text>
          </View>
          <View style={styles.heading4}>
            <Text>Who has fulfilled the required program of study in</Text>
          </View>
          <View style={styles.course}>
            <Text>{courseName}</Text>
          </View>
          <View style={styles.heading5}>
            <Text>
              We confer upon you all the rights and privileges of this
              achievement.
            </Text>
          </View>
          <View style={styles.line} />
          <View style={styles.directorName}>
            <Text>Damien Stark</Text>
          </View>
          <View style={styles.directorTitle}>
            <Text>Director</Text>
          </View>
          <View>
            <Image style={styles.signature} src={signature} />
          </View>
          <View style={styles.certNum}>
            <Text>Certificate #: {certNum}</Text>
          </View>
        </View>
      </Page>
    </Document>
  );
};

export default CertModel;

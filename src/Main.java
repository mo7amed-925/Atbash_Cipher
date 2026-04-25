import javafx.application.Application;
import javafx.scene.Scene;
import javafx.scene.web.WebView;
import javafx.stage.Stage;
import netscape.javascript.JSObject;
import javafx.concurrent.Worker;

import java.awt.Desktop;
import java.net.URI;

public class Main extends Application {

    @Override
    public void start(Stage stage) {

        System.setProperty("prism.order", "sw");

        WebView webView = new WebView();

        webView.getEngine().load(
                getClass().getResource("/resources/index.html").toExternalForm()
        );

        webView.getEngine().getLoadWorker().stateProperty().addListener((obs, o, n) -> {
            if (n == Worker.State.SUCCEEDED) {
                JSObject window = (JSObject) webView.getEngine().executeScript("window");
                window.setMember("java", new JavaBridge());
            }
        });

        stage.setTitle("Atbash Cipher");
        stage.setScene(new Scene(webView, 900, 600));
        stage.show();
    }

    public static void main(String[] args) {
        launch();
    }

    public class JavaBridge {

        public String encrypt(String text) {
            return AtbashCipher.transform(text);
        }

        public String decrypt(String text) {
            return AtbashCipher.transform(text);
        }

        public void openLink(String url) {
            try {
                Desktop.getDesktop().browse(new URI(url));
            } catch (Exception e) {
                e.printStackTrace();
            }
        }
    }
}